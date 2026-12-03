import { Router } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { rateLimit } from "express-rate-limit";
import { pool } from "./db.js";

// Slow down password guessing and mass sign-ups: 20 tries per 15 minutes per IP
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 20,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: { error: "Too many attempts. Please wait a few minutes and try again" },
});

const JWT_SECRET = process.env.JWT_SECRET;
if (!JWT_SECRET || JWT_SECRET.length < 32) {
  throw new Error("JWT_SECRET must be set in server/.env (at least 32 characters)");
}

const TOKEN_TTL = "7d";
const EMAIL_RE = /^\S+@\S+\.\S+$/;
const MIN_PASSWORD = 8;

// Only these fields ever leave the server (never password_hash)
function publicUser(row) {
  return { id: row.id, name: row.name, email: row.email, createdAt: row.created_at };
}

function makeToken(user) {
  return jwt.sign({ sub: String(user.id) }, JWT_SECRET, { expiresIn: TOKEN_TTL });
}

// Checks "Authorization: Bearer <token>" and puts the user id on req.userId
export function requireAuth(req, res, next) {
  const header = req.get("Authorization") || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : null;
  if (!token) return res.status(401).json({ error: "Please log in" });

  try {
    const payload = jwt.verify(token, JWT_SECRET);
    req.userId = Number(payload.sub);
    next();
  } catch {
    res.status(401).json({ error: "Your session has expired. Please log in again" });
  }
}

const router = Router();

router.post("/signup", authLimiter, async (req, res) => {
  const name = String(req.body?.name ?? "").trim();
  const email = String(req.body?.email ?? "").trim().toLowerCase();
  const password = String(req.body?.password ?? "");

  const errors = {};
  if (!name) errors.name = "Name is required";
  if (!EMAIL_RE.test(email)) errors.email = "Enter a valid email";
  if (password.length < MIN_PASSWORD) errors.password = `At least ${MIN_PASSWORD} characters`;
  if (Object.keys(errors).length) return res.status(400).json({ errors });

  const passwordHash = await bcrypt.hash(password, 12);
  try {
    const { rows } = await pool.query(
      `INSERT INTO users (name, email, password_hash)
       VALUES ($1, $2, $3)
       RETURNING id, name, email, created_at`,
      [name, email, passwordHash]
    );
    const user = rows[0];
    res.status(201).json({ token: makeToken(user), user: publicUser(user) });
  } catch (err) {
    if (err.code === "23505") {
      // unique_violation on email
      return res.status(409).json({ errors: { email: "This email is already registered" } });
    }
    throw err;
  }
});

router.post("/login", authLimiter, async (req, res) => {
  const email = String(req.body?.email ?? "").trim().toLowerCase();
  const password = String(req.body?.password ?? "");

  const { rows } = await pool.query(
    "SELECT id, name, email, password_hash, created_at FROM users WHERE email = $1",
    [email]
  );
  const user = rows[0];
  const ok = user && (await bcrypt.compare(password, user.password_hash));
  // Same message either way, so nobody can test which emails exist by logging in
  if (!ok) return res.status(401).json({ error: "Wrong email or password" });

  res.json({ token: makeToken(user), user: publicUser(user) });
});

router.get("/me", requireAuth, async (req, res) => {
  const { rows } = await pool.query(
    "SELECT id, name, email, created_at FROM users WHERE id = $1",
    [req.userId]
  );
  if (!rows[0]) return res.status(401).json({ error: "Account not found. Please log in again" });
  res.json({ user: publicUser(rows[0]) });
});

export default router;
