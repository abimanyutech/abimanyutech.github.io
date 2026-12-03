import "dotenv/config";
import express from "express";
import cors from "cors";
import { initDb } from "./db.js";
import authRoutes from "./auth.js";

const app = express();
const PORT = process.env.PORT || 5001;

app.use(cors({ origin: process.env.CLIENT_URL || "http://localhost:5173" }));
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

app.use("/api", authRoutes);

// Any unexpected error: log it here, send a plain message to the browser
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: "Something went wrong. Please try again" });
});

await initDb();
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
