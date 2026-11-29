import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const DATA_DIR = path.resolve(__dirname, 'data');
export const DB_PATH = path.join(DATA_DIR, 'portfolio.db');
const SECRET_PATH = path.join(DATA_DIR, '.secret');

export function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

function loadOrCreateSecret() {
  if (process.env.AUTH_SECRET && process.env.AUTH_SECRET.length >= 16) {
    return process.env.AUTH_SECRET;
  }
  ensureDataDir();
  if (fs.existsSync(SECRET_PATH)) {
    const existing = fs.readFileSync(SECRET_PATH, 'utf8').trim();
    if (existing.length >= 16) return existing;
  }
  const generated = crypto.randomBytes(32).toString('hex');
  fs.writeFileSync(SECRET_PATH, generated, { mode: 0o600 });
  return generated;
}

// Fixed Admin Credentials (overrideable via environment variables if desired)
export const ADMIN_EMAIL = (process.env.ADMIN_EMAIL || 'hassanwork.pk@gmail.com').trim().toLowerCase();
export const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'Hassan@2026';
export const ADMIN_NAME = 'Hassan Qurban';

export const AUTH_SECRET = loadOrCreateSecret();
export const SESSION_COOKIE_NAME = 'gq_portfolio_session';
export const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7; // 7 days
