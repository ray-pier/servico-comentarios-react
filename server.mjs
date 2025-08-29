import express from "express";
import sqlite3 from "sqlite3";
import { open } from "sqlite";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = 4000;

app.use(express.json());

// SQLite
const db = await open({ filename: "./comments.db", driver: sqlite3.Database });
await db.exec(`CREATE TABLE IF NOT EXISTS comments (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  productId TEXT,
  author TEXT,
  rating INTEGER,
  comment TEXT,
  verified BOOLEAN,
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
)`);

app.use("/", express.static(path.join(__dirname, "dist")));

// API
app.get("/api/comments", async (req, res) => {
  const rows = await db.all("SELECT * FROM comments WHERE productId=?", [req.query.productId]);
  res.json(rows);
});

app.post("/api/comments", async (req, res) => {
  const { productId, author, rating, comment, verified } = req.body;
  const result = await db.run(
    `INSERT INTO comments (productId, author, rating, comment, verified) VALUES (?, ?, ?, ?, ?)`,
    [productId, author, rating, comment, verified ? 1 : 0]
  );
  res.json({ id: result.lastID });
});

// Widget (React bundle)
// app.use("/widget", express.static(path.join(__dirname, "widget", "dist")));

app.get("widget", (req, res) => {
  res.sendFile(path.join(__dirname, "dist", "index.html"));
});

app.listen(PORT, () => {
  console.log(`Widget rodando em http://localhost:${PORT}/widget`);
});
