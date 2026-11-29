import { DatabaseSync } from 'node:sqlite';
import { DB_PATH, ensureDataDir } from './config.js';

let dbInstance = null;

export function getDb() {
  if (dbInstance) return dbInstance;

  ensureDataDir();
  const db = new DatabaseSync(DB_PATH);

  db.exec('PRAGMA journal_mode = WAL;');
  db.exec('PRAGMA foreign_keys = ON;');

  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT NOT NULL UNIQUE,
      name TEXT NOT NULL,
      phone TEXT NOT NULL DEFAULT '',
      role TEXT NOT NULL DEFAULT 'client',
      login_count INTEGER NOT NULL DEFAULT 1,
      last_login_at TEXT NOT NULL,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS work_requests (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      client_name TEXT NOT NULL,
      client_email TEXT NOT NULL,
      client_phone TEXT NOT NULL DEFAULT '',
      engagement_type TEXT NOT NULL DEFAULT 'Project Inquiry',
      company_or_role TEXT NOT NULL DEFAULT '',
      service_type TEXT NOT NULL DEFAULT 'Web Design',
      budget TEXT NOT NULL DEFAULT 'Flexible',
      message TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'pending',
      admin_note TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
    CREATE INDEX IF NOT EXISTS idx_requests_user_id ON work_requests(user_id);
    CREATE INDEX IF NOT EXISTS idx_requests_status ON work_requests(status);
  `);

  // Safe migration for existing databases created before hiring fields were added
  const cols = db.prepare('PRAGMA table_info(work_requests)').all().map((c) => c.name);
  if (!cols.includes('engagement_type')) {
    db.exec("ALTER TABLE work_requests ADD COLUMN engagement_type TEXT NOT NULL DEFAULT 'Project Inquiry';");
  }
  if (!cols.includes('company_or_role')) {
    db.exec("ALTER TABLE work_requests ADD COLUMN company_or_role TEXT NOT NULL DEFAULT '';");
  }

  dbInstance = db;
  return dbInstance;
}
