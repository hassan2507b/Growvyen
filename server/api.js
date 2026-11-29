import { ADMIN_EMAIL, ADMIN_NAME } from './config.js';
import { getDb } from './db.js';
import {
  buildClearSessionCookie,
  buildSessionCookie,
  getSessionFromRequest,
  signSession,
  verifyAdminCredentials,
} from './auth.js';

const VALID_STATUSES = new Set(['pending', 'in_progress', 'completed', 'archived']);
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function sendJson(res, statusCode, payload, headers = {}) {
  const body = JSON.stringify(payload);
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    ...headers,
  });
  res.end(body);
}

function readJsonBody(req, maxBytes = 1024 * 1024) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > maxBytes) {
        reject(new Error('Payload too large'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      if (chunks.length === 0) {
        resolve({});
        return;
      }
      try {
        const raw = Buffer.concat(chunks).toString('utf8');
        resolve(JSON.parse(raw));
      } catch {
        reject(new Error('Invalid JSON body'));
      }
    });
    req.on('error', reject);
  });
}

function requireAuth(req, res) {
  const session = getSessionFromRequest(req);
  if (!session) {
    sendJson(res, 401, { error: 'Authentication required. Please log in.' });
    return null;
  }
  return session;
}

function requireAdmin(req, res) {
  const session = requireAuth(req, res);
  if (!session) return null;
  if (session.role !== 'admin') {
    sendJson(res, 403, { error: 'Admin access required.' });
    return null;
  }
  return session;
}

export async function handleApiRequest(req, res) {
  const url = new URL(req.url || '/', 'http://localhost');
  const pathname = url.pathname;

  if (!pathname.startsWith('/api/')) {
    return false;
  }

  const method = (req.method || 'GET').toUpperCase();

  try {
    if (method === 'GET' && pathname === '/api/health') {
      getDb();
      sendJson(res, 200, { ok: true, timestamp: new Date().toISOString() });
      return true;
    }

    if (method === 'GET' && pathname === '/api/auth/me') {
      const session = getSessionFromRequest(req);
      if (!session) {
        sendJson(res, 200, { user: null });
        return true;
      }

      if (session.role === 'admin') {
        sendJson(res, 200, {
          user: {
            role: 'admin',
            email: ADMIN_EMAIL,
            name: ADMIN_NAME,
          },
        });
        return true;
      }

      const db = getDb();
      const user = db
        .prepare('SELECT id, email, name, phone, role, login_count, last_login_at, created_at FROM users WHERE id = ?')
        .get(session.id);

      if (!user) {
        sendJson(res, 200, { user: null }, { 'Set-Cookie': buildClearSessionCookie() });
        return true;
      }

      sendJson(res, 200, { user });
      return true;
    }

    if (method === 'POST' && pathname === '/api/auth/login') {
      const body = await readJsonBody(req);
      const rawEmail = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
      const password = typeof body.password === 'string' ? body.password : '';
      const mode = body.mode === 'admin' || (body.mode !== 'client' && password.length > 0) ? 'admin' : 'client';

      if (!rawEmail || !EMAIL_REGEX.test(rawEmail)) {
        sendJson(res, 400, { error: 'Please enter a valid email address.' });
        return true;
      }

      if (mode === 'admin') {
        if (!password) {
          sendJson(res, 400, { error: 'Admin password is required.' });
          return true;
        }
        if (!verifyAdminCredentials(rawEmail, password)) {
          sendJson(res, 401, { error: 'Invalid admin email or password.' });
          return true;
        }

        const token = signSession({
          role: 'admin',
          email: ADMIN_EMAIL,
          name: ADMIN_NAME,
        });

        sendJson(
          res,
          200,
          {
            user: {
              role: 'admin',
              email: ADMIN_EMAIL,
              name: ADMIN_NAME,
            },
          },
          { 'Set-Cookie': buildSessionCookie(token) }
        );
        return true;
      }

      // Client login flow: prevent impersonating fixed admin email without password
      if (rawEmail === ADMIN_EMAIL) {
        sendJson(res, 403, {
          error: 'This email belongs to Admin. Please use Admin Login with your password.',
          requiresAdminPassword: true,
        });
        return true;
      }

      const db = getDb();
      const now = new Date().toISOString();
      const existing = db.prepare('SELECT * FROM users WHERE email = ?').get(rawEmail);
      const incomingName = typeof body.name === 'string' ? body.name.trim() : '';
      const incomingPhone = typeof body.phone === 'string' ? body.phone.trim() : '';

      let user;
      if (existing) {
        const nextName = incomingName || existing.name;
        const nextPhone = incomingPhone || existing.phone;
        db.prepare(
          'UPDATE users SET name = ?, phone = ?, login_count = login_count + 1, last_login_at = ? WHERE id = ?'
        ).run(nextName, nextPhone, now, existing.id);
        user = db
          .prepare('SELECT id, email, name, phone, role, login_count, last_login_at, created_at FROM users WHERE id = ?')
          .get(existing.id);
      } else {
        if (!incomingName) {
          sendJson(res, 400, {
            error: 'Please enter your name to sign in with this email.',
            needsName: true,
          });
          return true;
        }
        const result = db
          .prepare(
            'INSERT INTO users (email, name, phone, role, login_count, last_login_at, created_at) VALUES (?, ?, ?, ?, 1, ?, ?)'
          )
          .run(rawEmail, incomingName, incomingPhone, 'client', now, now);
        user = db
          .prepare('SELECT id, email, name, phone, role, login_count, last_login_at, created_at FROM users WHERE id = ?')
          .get(result.lastInsertRowid);
      }

      const token = signSession({
        id: user.id,
        role: 'client',
        email: user.email,
        name: user.name,
      });

      sendJson(res, 200, { user }, { 'Set-Cookie': buildSessionCookie(token) });
      return true;
    }

    if (method === 'POST' && pathname === '/api/auth/logout') {
      sendJson(res, 200, { ok: true }, { 'Set-Cookie': buildClearSessionCookie() });
      return true;
    }

    if (method === 'GET' && pathname === '/api/requests/mine') {
      const session = requireAuth(req, res);
      if (!session) return true;

      const db = getDb();
      if (session.role === 'admin') {
        const requests = db.prepare('SELECT * FROM work_requests ORDER BY created_at DESC').all();
        sendJson(res, 200, { requests });
        return true;
      }

      const requests = db
        .prepare('SELECT * FROM work_requests WHERE user_id = ? ORDER BY created_at DESC')
        .all(session.id);
      sendJson(res, 200, { requests });
      return true;
    }

    if (method === 'POST' && pathname === '/api/requests') {
      const session = requireAuth(req, res);
      if (!session) return true;

      if (session.role !== 'client') {
        sendJson(res, 403, { error: 'Please sign in with a client email account to submit work requests.' });
        return true;
      }

      const db = getDb();
      const user = db.prepare('SELECT * FROM users WHERE id = ?').get(session.id);
      if (!user) {
        sendJson(res, 401, { error: 'Client session expired. Please sign in with your email again.' });
        return true;
      }

      const body = await readJsonBody(req);
      const clientName = (typeof body.name === 'string' && body.name.trim()) || user.name;
      const clientPhone = typeof body.phone === 'string' ? body.phone.trim() : user.phone || '';
      const engagementType =
        (typeof body.engagementType === 'string' && body.engagementType.trim()) || 'Project Inquiry';
      const companyOrRole = typeof body.companyOrRole === 'string' ? body.companyOrRole.trim() : '';
      const serviceType = (typeof body.serviceType === 'string' && body.serviceType.trim()) || 'Web Design';
      const budget = (typeof body.budget === 'string' && body.budget.trim()) || "Let's Discuss";
      const message = typeof body.message === 'string' ? body.message.trim() : '';

      if (!message || message.length < 5) {
        sendJson(res, 400, { error: 'Please describe your project or hiring details (at least 5 characters).' });
        return true;
      }

      const now = new Date().toISOString();
      if (clientPhone && clientPhone !== user.phone) {
        db.prepare('UPDATE users SET phone = ?, name = ? WHERE id = ?').run(clientPhone, clientName, user.id);
      } else if (clientName !== user.name) {
        db.prepare('UPDATE users SET name = ? WHERE id = ?').run(clientName, user.id);
      }

      const result = db
        .prepare(
          `INSERT INTO work_requests
            (user_id, client_name, client_email, client_phone, engagement_type, company_or_role, service_type, budget, message, status, admin_note, created_at, updated_at)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending', '', ?, ?)`
        )
        .run(
          user.id,
          clientName,
          user.email,
          clientPhone,
          engagementType,
          companyOrRole,
          serviceType,
          budget,
          message,
          now,
          now
        );

      const created = db.prepare('SELECT * FROM work_requests WHERE id = ?').get(result.lastInsertRowid);
      sendJson(res, 201, { request: created });
      return true;
    }

    if (method === 'GET' && pathname === '/api/admin/dashboard') {
      const admin = requireAdmin(req, res);
      if (!admin) return true;

      const db = getDb();
      const requests = db
        .prepare(
          `SELECT wr.*, u.login_count, u.last_login_at
           FROM work_requests wr
           LEFT JOIN users u ON u.id = wr.user_id
           ORDER BY wr.created_at DESC`
        )
        .all();

      const clients = db
        .prepare(
          `SELECT u.*,
            COUNT(wr.id) AS request_count,
            MAX(wr.created_at) AS last_request_at
           FROM users u
           LEFT JOIN work_requests wr ON wr.user_id = u.id
           GROUP BY u.id
           ORDER BY u.last_login_at DESC`
        )
        .all();

      const stats = {
        totalRequests: requests.length,
        pendingRequests: requests.filter((r) => r.status === 'pending').length,
        inProgressRequests: requests.filter((r) => r.status === 'in_progress').length,
        completedRequests: requests.filter((r) => r.status === 'completed').length,
        totalClients: clients.length,
      };

      sendJson(res, 200, { stats, requests, clients });
      return true;
    }

    const reqMatch = pathname.match(/^\/api\/admin\/requests\/(\d+)$/);
    if (reqMatch) {
      const admin = requireAdmin(req, res);
      if (!admin) return true;

      const requestId = Number(reqMatch[1]);
      const db = getDb();
      const existing = db.prepare('SELECT * FROM work_requests WHERE id = ?').get(requestId);
      if (!existing) {
        sendJson(res, 404, { error: 'Work request not found.' });
        return true;
      }

      if (method === 'PATCH') {
        const body = await readJsonBody(req);
        const nextStatus = typeof body.status === 'string' ? body.status.trim() : existing.status;
        if (!VALID_STATUSES.has(nextStatus)) {
          sendJson(res, 400, { error: 'Invalid status value.' });
          return true;
        }
        const nextNote = typeof body.admin_note === 'string' ? body.admin_note : existing.admin_note;
        const now = new Date().toISOString();

        db.prepare('UPDATE work_requests SET status = ?, admin_note = ?, updated_at = ? WHERE id = ?').run(
          nextStatus,
          nextNote,
          now,
          requestId
        );

        const updated = db.prepare('SELECT * FROM work_requests WHERE id = ?').get(requestId);
        sendJson(res, 200, { request: updated });
        return true;
      }

      if (method === 'DELETE') {
        db.prepare('DELETE FROM work_requests WHERE id = ?').run(requestId);
        sendJson(res, 200, { ok: true, deletedId: requestId });
        return true;
      }
    }

    const clientMatch = pathname.match(/^\/api\/admin\/clients\/(\d+)$/);
    if (clientMatch && method === 'DELETE') {
      const admin = requireAdmin(req, res);
      if (!admin) return true;

      const clientId = Number(clientMatch[1]);
      const db = getDb();
      const existing = db.prepare('SELECT * FROM users WHERE id = ?').get(clientId);
      if (!existing) {
        sendJson(res, 404, { error: 'Client not found.' });
        return true;
      }

      db.prepare('DELETE FROM users WHERE id = ?').run(clientId);
      sendJson(res, 200, { ok: true, deletedId: clientId });
      return true;
    }

    sendJson(res, 404, { error: 'API endpoint not found.' });
    return true;
  } catch (err) {
    console.error('API Error:', err);
    sendJson(res, 500, { error: err?.message || 'Internal server error.' });
    return true;
  }
}
