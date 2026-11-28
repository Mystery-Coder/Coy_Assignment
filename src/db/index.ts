import "server-only";
import Database from "better-sqlite3";
import { drizzle } from "drizzle-orm/better-sqlite3";
import * as schema from "./schema";
import path from "path";
import fs from "fs";

const dbDirectory = path.join(process.cwd(), "data");
const dbPath = path.join(dbDirectory, "coy.db");

if (!fs.existsSync(dbDirectory)) {
  fs.mkdirSync(dbDirectory, { recursive: true });
}

function createDb() {
  const sqlite = new Database(dbPath);
  sqlite.pragma("journal_mode = WAL");
  return drizzle(sqlite, { schema });
}

// Singleton: prevent multiple DB connections during hot reload in dev
const globalWithDb = global as typeof globalThis & {
  _coyDb?: ReturnType<typeof createDb>;
};

export const db =
  process.env.NODE_ENV === "production"
    ? createDb()
    : (globalWithDb._coyDb ??= createDb());
