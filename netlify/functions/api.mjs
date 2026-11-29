import crypto from 'node:crypto';
import { getStore } from '@netlify/blobs';

const ADMIN_EMAIL = (process.env.ADMIN_EMAIL || 'hassanwork.pk@gmail.com').trim().toLowerCase();
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'Hassan@2026';
const ADMIN_NAME = 'Hassan Qurban';

const SESSION_COOKIE_NAME = 'gq_portfolio_session';
const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7; // 7 days
const VALID_STATUSES = new Set(['pending', 'in_progress', 'completed', 'archived']);
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const STORE_NAME = 'portfolio-db';
const DB_KEY = 'state-v1';
const SECRET_KEY = 'auth-secret-v1';

function getPortfolioStore() {
  return getStore({ name: STORE_NAME, consistency: 'strong' });
}

function safeEqualStrings(a, b) {
  const bufA = Buffer.from(String(a), 'utf8');
  const bufB = Buffer.from(String(b), 'utf8');
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

function verifyAdminCredentials(email, password) {
  if (!email || typeof password !== 'string') return false;
  const emailMatch = safeEqualStrings(email.trim().toLowerCase(), ADMIN_EMAIL);
  const passMatch = safeEqualStrings(password, ADMIN_PASSWORD);
  return emailMatch && passMatch;
}

async function getAuthSecret(store) {
  if (process.env.AUTH_SECRET && process.env.AUTH_SECRET.length >= 16) {
    return process.env.AUTH_SECRET;
  }

  const existing = await store.get(SECRET_KEY, { type: 'text' });
  if (existing && existing.length >= 16) {
    return existing;
  }

  const generated = crypto.randomBytes(32).toString('hex');
  await store.set(SECRET_KEY, generated, { onlyIfNew: true }).catch(() => {});
  const persisted = await store.get(SECRET_KEY, { type: 'text' });
  return persisted || generated;
}

function signSession(payload, secret) {
  const data = {
    ...payload,
    exp: Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS,
  };
  const encoded = Buffer.from(JSON.stringify(data), 'utf8').toString('base64url');
  const sig = crypto.createHmac('sha256', secret).update(encoded).digest('base64url');
  return `${encoded}.${sig}`;
}

function verifySession(token, secret) {
  if (!token || typeof token !== 'string') return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [encoded, sig] = parts;
  const expectedSig = crypto.createHmac('sha256', secret).update(encoded).digest('base64url');
  if (!safeEqualStrings(sig, expectedSig)) return null;

  try {
    const parsed = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8'));
    if (!parsed || typeof parsed.exp !== 'number') return null;
    if (parsed.exp < Math.floor(Date.now() / 1000)) return null;
    return parsed;
  } catch {
    return null;
  }
}

function parseCookies(cookieHeader = '') {
  const cookies = {};
  if (!cookieHeader) return cookies;
  for (const pair of cookieHeader.split(';')) {
    const idx = pair.indexOf('=');
    if (idx === -1) continue;
    const key = pair.slice(0, idx).trim();
    const val = pair.slice(idx + 1).trim();
    if (key) {
      try {
        cookies[key] = decodeURIComponent(val);
      } catch {
        cookies[key] = val;
      }
    }
  }
  return cookies;
}

function buildSessionCookie(token, isHttps) {
  const secureFlag = isHttps ? '; Secure' : '';
  return `${SESSION_COOKIE_NAME}=${encodeURIComponent(token)}; HttpOnly; Path=/; SameSite=Lax; Max-Age=${SESSION_TTL_SECONDS}${secureFlag}`;
}

function buildClearSessionCookie(isHttps) {
  const secureFlag = isHttps ? '; Secure' : '';
  return `${SESSION_COOKIE_NAME}=; HttpOnly; Path=/; SameSite=Lax; Max-Age=0${secureFlag}`;
}

function jsonResponse(status, payload, extraHeaders = {}) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      ...extraHeaders,
    },
  });
}

function createEmptyDb() {
  return {
    nextUserId: 1,
    nextRequestId: 1,
    users: [],
    workRequests: [],
  };
}

async function readDb(store) {
  const entry = await store.getWithMetadata(DB_KEY, { type: 'json' });
  if (!entry || !entry.data) {
    return { data: createEmptyDb(), etag: null };
  }
  return {
    data: {
      nextUserId: entry.data.nextUserId || 1,
      nextRequestId: entry.data.nextRequestId || 1,
      users: Array.isArray(entry.data.users) ? entry.data.users : [],
      workRequests: Array.isArray(entry.data.workRequests) ? entry.data.workRequests : [],
    },
    etag: entry.etag || null,
  };
}

async function mutateDb(store, mutator) {
  for (let attempt = 0; attempt < 4; attempt++) {
    const { data, etag } = await readDb(store);
    const result = mutator(data);
    if (result?.abort) {
      return result.value;
    }

    const writeOptions = etag ? { onlyIfMatch: etag } : { onlyIfNew: true };
    const writeResult = await store.setJSON(DB_KEY, data, writeOptions);
    if (writeResult?.modified !== false) {
      return result?.value;
    }
  }
  throw new Error('Could not save data due to concurrent updates. Please try again.');
}

async function readJsonBody(req) {
  const text = await req.text();
  if (!text) return {};
  try {
    return JSON.parse(text);
  } catch {
    throw new Error('Invalid JSON body');
  }
}

export default async (req) => {
  const url = new URL(req.url);
  const pathname = url.pathname;
  const method = req.method.toUpperCase();
  const isHttps = url.protocol === 'https:' || req.headers.get('x-forwarded-proto') === 'https';

  try {
    const store = getPortfolioStore();
    const secret = await getAuthSecret(store);

    const getSession = () => {
      const cookies = parseCookies(req.headers.get('cookie') || '');
      return verifySession(cookies[SESSION_COOKIE_NAME], secret);
    };

    if (method === 'GET' && pathname === '/api/health') {
      return jsonResponse(200, { ok: true, runtime: 'netlify', timestamp: new Date().toISOString() });
    }

    if (method === 'GET' && pathname === '/api/auth/me') {
      const session = getSession();
      if (!session) {
        return jsonResponse(200, { user: null });
      }

      if (session.role === 'admin') {
        return jsonResponse(200, {
          user: { role: 'admin', email: ADMIN_EMAIL, name: ADMIN_NAME },
        });
      }

      const { data } = await readDb(store);
      const user = data.users.find((u) => u.id === session.id) || null;
      if (!user) {
        return jsonResponse(200, { user: null }, { 'Set-Cookie': buildClearSessionCookie(isHttps) });
      }

      return jsonResponse(200, { user });
    }

    if (method === 'POST' && pathname === '/api/auth/login') {
      const body = await readJsonBody(req);
      const rawEmail = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
      const password = typeof body.password === 'string' ? body.password : '';
      const mode = body.mode === 'admin' || (body.mode !== 'client' && password.length > 0) ? 'admin' : 'client';

      if (!rawEmail || !EMAIL_REGEX.test(rawEmail)) {
        return jsonResponse(400, { error: 'Please enter a valid email address.' });
      }

      if (mode === 'admin') {
        if (!password) {
          return jsonResponse(400, { error: 'Admin password is required.' });
        }
        if (!verifyAdminCredentials(rawEmail, password)) {
          return jsonResponse(401, { error: 'Invalid admin email or password.' });
        }

        const token = signSession({ role: 'admin', email: ADMIN_EMAIL, name: ADMIN_NAME }, secret);
        return jsonResponse(
          200,
          { user: { role: 'admin', email: ADMIN_EMAIL, name: ADMIN_NAME } },
          { 'Set-Cookie': buildSessionCookie(token, isHttps) }
        );
      }

      if (rawEmail === ADMIN_EMAIL) {
        return jsonResponse(403, {
          error: 'This email belongs to Admin. Please use Admin Login with your password.',
          requiresAdminPassword: true,
        });
      }

      const incomingName = typeof body.name === 'string' ? body.name.trim() : '';
      const incomingPhone = typeof body.phone === 'string' ? body.phone.trim() : '';
      const now = new Date().toISOString();

      const outcome = await mutateDb(store, (db) => {
        const existing = db.users.find((u) => u.email === rawEmail);
        if (existing) {
          existing.name = incomingName || existing.name;
          existing.phone = incomingPhone || existing.phone;
          existing.login_count = (existing.login_count || 1) + 1;
          existing.last_login_at = now;
          return { value: { user: { ...existing } } };
        }

        if (!incomingName) {
          return {
            abort: true,
            value: {
              errorStatus: 400,
              errorPayload: {
                error: 'Please enter your name to sign in with this email.',
                needsName: true,
              },
            },
          };
        }

        const newUser = {
          id: db.nextUserId++,
          email: rawEmail,
          name: incomingName,
          phone: incomingPhone,
          role: 'client',
          login_count: 1,
          last_login_at: now,
          created_at: now,
        };
        db.users.push(newUser);
        return { value: { user: { ...newUser } } };
      });

      if (outcome.errorStatus) {
        return jsonResponse(outcome.errorStatus, outcome.errorPayload);
      }

      const token = signSession(
        {
          id: outcome.user.id,
          role: 'client',
          email: outcome.user.email,
          name: outcome.user.name,
        },
        secret
      );
      return jsonResponse(200, { user: outcome.user }, { 'Set-Cookie': buildSessionCookie(token, isHttps) });
    }

    if (method === 'POST' && pathname === '/api/auth/logout') {
      return jsonResponse(200, { ok: true }, { 'Set-Cookie': buildClearSessionCookie(isHttps) });
    }

    if (method === 'GET' && pathname === '/api/requests/mine') {
      const session = getSession();
      if (!session) {
        return jsonResponse(401, { error: 'Authentication required. Please log in.' });
      }

      const { data } = await readDb(store);
      const sorted = [...data.workRequests].sort((a, b) => b.created_at.localeCompare(a.created_at));
      if (session.role === 'admin') {
        return jsonResponse(200, { requests: sorted });
      }
      return jsonResponse(200, { requests: sorted.filter((r) => r.user_id === session.id) });
    }

    if (method === 'POST' && pathname === '/api/requests') {
      const session = getSession();
      if (!session) {
        return jsonResponse(401, { error: 'Authentication required. Please log in.' });
      }
      if (session.role !== 'client') {
        return jsonResponse(403, { error: 'Please sign in with a client email account to submit work requests.' });
      }

      const body = await readJsonBody(req);
      const message = typeof body.message === 'string' ? body.message.trim() : '';
      if (!message || message.length < 5) {
        return jsonResponse(400, { error: 'Please describe your project or hiring details (at least 5 characters).' });
      }

      const now = new Date().toISOString();
      const outcome = await mutateDb(store, (db) => {
        const user = db.users.find((u) => u.id === session.id);
        if (!user) {
          return {
            abort: true,
            value: {
              errorStatus: 401,
              errorPayload: { error: 'Client session expired. Please sign in with your email again.' },
            },
          };
        }

        const clientName = (typeof body.name === 'string' && body.name.trim()) || user.name;
        const clientPhone = typeof body.phone === 'string' ? body.phone.trim() : user.phone || '';
        const engagementType =
          (typeof body.engagementType === 'string' && body.engagementType.trim()) || 'Project Inquiry';
        const companyOrRole = typeof body.companyOrRole === 'string' ? body.companyOrRole.trim() : '';
        const serviceType = (typeof body.serviceType === 'string' && body.serviceType.trim()) || 'Web Design';
        const budget = (typeof body.budget === 'string' && body.budget.trim()) || 'Discuss via Contact';

        if (clientPhone && clientPhone !== user.phone) user.phone = clientPhone;
        if (clientName !== user.name) user.name = clientName;

        const created = {
          id: db.nextRequestId++,
          user_id: user.id,
          client_name: clientName,
          client_email: user.email,
          client_phone: clientPhone,
          engagement_type: engagementType,
          company_or_role: companyOrRole,
          service_type: serviceType,
          budget,
          message,
          status: 'pending',
          admin_note: '',
          created_at: now,
          updated_at: now,
        };
        db.workRequests.push(created);
        return { value: { request: created } };
      });

      if (outcome.errorStatus) {
        return jsonResponse(outcome.errorStatus, outcome.errorPayload);
      }

      return jsonResponse(201, { request: outcome.request });
    }

    if (method === 'GET' && pathname === '/api/admin/dashboard') {
      const session = getSession();
      if (!session) return jsonResponse(401, { error: 'Authentication required. Please log in.' });
      if (session.role !== 'admin') return jsonResponse(403, { error: 'Admin access required.' });

      const { data } = await readDb(store);
      const userMap = new Map(data.users.map((u) => [u.id, u]));

      const requests = [...data.workRequests]
        .sort((a, b) => b.created_at.localeCompare(a.created_at))
        .map((wr) => {
          const u = userMap.get(wr.user_id);
          return {
            ...wr,
            login_count: u?.login_count ?? 1,
            last_login_at: u?.last_login_at ?? wr.created_at,
          };
        });

      const clients = [...data.users]
        .sort((a, b) => b.last_login_at.localeCompare(a.last_login_at))
        .map((u) => {
          const userReqs = data.workRequests.filter((r) => r.user_id === u.id);
          const lastReq = userReqs.reduce(
            (latest, r) => (!latest || r.created_at > latest ? r.created_at : latest),
            null
          );
          return {
            ...u,
            request_count: userReqs.length,
            last_request_at: lastReq,
          };
        });

      const stats = {
        totalRequests: requests.length,
        pendingRequests: requests.filter((r) => r.status === 'pending').length,
        inProgressRequests: requests.filter((r) => r.status === 'in_progress').length,
        completedRequests: requests.filter((r) => r.status === 'completed').length,
        totalClients: clients.length,
      };

      return jsonResponse(200, { stats, requests, clients });
    }

    const reqMatch = pathname.match(/^\/api\/admin\/requests\/(\d+)$/);
    if (reqMatch) {
      const session = getSession();
      if (!session) return jsonResponse(401, { error: 'Authentication required. Please log in.' });
      if (session.role !== 'admin') return jsonResponse(403, { error: 'Admin access required.' });

      const requestId = Number(reqMatch[1]);

      if (method === 'PATCH') {
        const body = await readJsonBody(req);
        const outcome = await mutateDb(store, (db) => {
          const target = db.workRequests.find((r) => r.id === requestId);
          if (!target) {
            return { abort: true, value: { errorStatus: 404, errorPayload: { error: 'Work request not found.' } } };
          }

          const nextStatus = typeof body.status === 'string' ? body.status.trim() : target.status;
          if (!VALID_STATUSES.has(nextStatus)) {
            return { abort: true, value: { errorStatus: 400, errorPayload: { error: 'Invalid status value.' } } };
          }

          target.status = nextStatus;
          if (typeof body.admin_note === 'string') {
            target.admin_note = body.admin_note;
          }
          target.updated_at = new Date().toISOString();
          return { value: { request: { ...target } } };
        });

        if (outcome.errorStatus) return jsonResponse(outcome.errorStatus, outcome.errorPayload);
        return jsonResponse(200, { request: outcome.request });
      }

      if (method === 'DELETE') {
        const outcome = await mutateDb(store, (db) => {
          const idx = db.workRequests.findIndex((r) => r.id === requestId);
          if (idx === -1) {
            return { abort: true, value: { errorStatus: 404, errorPayload: { error: 'Work request not found.' } } };
          }
          db.workRequests.splice(idx, 1);
          return { value: { ok: true, deletedId: requestId } };
        });

        if (outcome.errorStatus) return jsonResponse(outcome.errorStatus, outcome.errorPayload);
        return jsonResponse(200, outcome);
      }
    }

    const clientMatch = pathname.match(/^\/api\/admin\/clients\/(\d+)$/);
    if (clientMatch && method === 'DELETE') {
      const session = getSession();
      if (!session) return jsonResponse(401, { error: 'Authentication required. Please log in.' });
      if (session.role !== 'admin') return jsonResponse(403, { error: 'Admin access required.' });

      const clientId = Number(clientMatch[1]);
      const outcome = await mutateDb(store, (db) => {
        const idx = db.users.findIndex((u) => u.id === clientId);
        if (idx === -1) {
          return { abort: true, value: { errorStatus: 404, errorPayload: { error: 'Client not found.' } } };
        }
        db.users.splice(idx, 1);
        db.workRequests = db.workRequests.filter((r) => r.user_id !== clientId);
        return { value: { ok: true, deletedId: clientId } };
      });

      if (outcome.errorStatus) return jsonResponse(outcome.errorStatus, outcome.errorPayload);
      return jsonResponse(200, outcome);
    }

    return jsonResponse(404, { error: 'API endpoint not found.' });
  } catch (err) {
    console.error('Netlify API Error:', err);
    return jsonResponse(500, { error: err?.message || 'Internal server error.' });
  }
};

export const config = {
  path: '/api/*',
};
