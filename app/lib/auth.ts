import "server-only";

import { createHash, randomBytes } from "node:crypto";
import { mkdirSync } from "node:fs";
import path from "node:path";
import Database from "better-sqlite3";

export const SESSION_COOKIE_NAME = "caffesa_session";
export const SESSION_DURATION_SECONDS = 60 * 60 * 24 * 7;

export function shouldUseSecureCookie(request: Request) {
  const forwardedProtocol = request.headers.get("x-forwarded-proto")?.split(",")[0].trim();
  return new URL(request.url).protocol === "https:" || forwardedProtocol === "https";
}

export type AuthUser = {
  id: number;
  name: string;
  email: string;
};

type UserRow = AuthUser & {
  password_hash: string;
};

type AuthGlobal = typeof globalThis & {
  caffesaAuthDatabase?: Database.Database;
};

const globalForAuth = globalThis as AuthGlobal;

export function getDatabase() {
  if (globalForAuth.caffesaAuthDatabase) {
    return globalForAuth.caffesaAuthDatabase;
  }

  const dataDirectory = path.join(process.cwd(), "data");
  mkdirSync(dataDirectory, { recursive: true });
  const databasePath = path.join(dataDirectory, "caffesa.sqlite");

  const database = new Database(databasePath);
  database.pragma("journal_mode = WAL");
  database.pragma("foreign_keys = ON");
  database.pragma("busy_timeout = 5000");
  database.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL COLLATE NOCASE UNIQUE,
      password_hash TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS sessions (
      token_hash TEXT PRIMARY KEY,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      expires_at INTEGER NOT NULL
    );

    CREATE INDEX IF NOT EXISTS sessions_user_id_idx ON sessions(user_id);
    CREATE INDEX IF NOT EXISTS sessions_expires_at_idx ON sessions(expires_at);
  `);

  globalForAuth.caffesaAuthDatabase = database;
  return database;
}

function hashSessionToken(token: string) {
  return createHash("sha256").update(token).digest("hex");
}

export function createUser(name: string, email: string, passwordHash: string) {
  const database = getDatabase();
  const result = database
    .prepare(
      `INSERT INTO users (name, email, password_hash)
       VALUES (?, ?, ?)
       ON CONFLICT(email) DO NOTHING`,
    )
    .run(name, email, passwordHash);

  if (result.changes === 0) return null;

  return database
    .prepare("SELECT id, name, email FROM users WHERE id = ?")
    .get(Number(result.lastInsertRowid)) as AuthUser;
}

export function findUserByEmail(email: string) {
  return getDatabase()
    .prepare("SELECT id, name, email, password_hash FROM users WHERE email = ?")
    .get(email) as UserRow | undefined;
}

export function createSession(userId: number) {
  const token = randomBytes(32).toString("base64url");
  const expiresAt = Date.now() + SESSION_DURATION_SECONDS * 1000;
  const database = getDatabase();

  database.prepare("DELETE FROM sessions WHERE expires_at <= ?").run(Date.now());
  database
    .prepare("INSERT INTO sessions (token_hash, user_id, expires_at) VALUES (?, ?, ?)")
    .run(hashSessionToken(token), userId, expiresAt);

  return { token, expiresAt };
}

export function findUserBySession(token: string) {
  return getDatabase()
    .prepare(
      `SELECT users.id, users.name, users.email
       FROM sessions
       JOIN users ON users.id = sessions.user_id
       WHERE sessions.token_hash = ? AND sessions.expires_at > ?`,
    )
    .get(hashSessionToken(token), Date.now()) as AuthUser | undefined;
}

export function deleteSession(token: string) {
  getDatabase()
    .prepare("DELETE FROM sessions WHERE token_hash = ?")
    .run(hashSessionToken(token));
}
