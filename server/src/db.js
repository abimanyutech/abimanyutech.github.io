import pg from "pg";

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL is not set. Add it to server/.env");
}

// One shared pool of connections to Postgres (Neon).
// SSL is turned on by ?sslmode=require in the connection string.
export const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });

// Create the tables the app needs, if they are not there yet.
export async function initDb() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id            SERIAL PRIMARY KEY,
      name          TEXT NOT NULL,
      email         TEXT NOT NULL UNIQUE,
      password_hash TEXT NOT NULL,
      created_at    TIMESTAMPTZ NOT NULL DEFAULT now()
    )
  `);
}
