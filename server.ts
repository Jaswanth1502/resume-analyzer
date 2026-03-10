import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import Database from "better-sqlite3";
import fs from "fs";

// Initialize SQLite database
const db = new Database("database.sqlite");

// Create tables if they don't exist
db.exec(`
  CREATE TABLE IF NOT EXISTS analyses (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    resumeText TEXT,
    jobDescription TEXT,
    matchedSkills TEXT,
    missingSkills TEXT,
    score REAL,
    recommendations TEXT,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.get("/api/history", (req, res) => {
    try {
      const rows = db.prepare("SELECT * FROM analyses ORDER BY createdAt DESC").all();
      // Parse JSON strings back to arrays
      const history = rows.map((row: any) => ({
        ...row,
        matchedSkills: JSON.parse(row.matchedSkills),
        missingSkills: JSON.parse(row.missingSkills),
      }));
      res.json(history);
    } catch (error) {
      console.error("Error fetching history:", error);
      res.status(500).json({ error: "Failed to fetch history" });
    }
  });

  app.post("/api/history", (req, res) => {
    const { resumeText, jobDescription, matchedSkills, missingSkills, score, recommendations } = req.body;
    
    try {
      const stmt = db.prepare(`
        INSERT INTO analyses (resumeText, jobDescription, matchedSkills, missingSkills, score, recommendations)
        VALUES (?, ?, ?, ?, ?, ?)
      `);
      
      const result = stmt.run(
        resumeText,
        jobDescription,
        JSON.stringify(matchedSkills),
        JSON.stringify(missingSkills),
        score,
        recommendations
      );
      
      res.status(201).json({ id: result.lastInsertRowid });
    } catch (error) {
      console.error("Error saving analysis:", error);
      res.status(500).json({ error: "Failed to save analysis" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Serve static files in production
    const distPath = path.resolve(process.cwd(), "dist");
    if (fs.existsSync(distPath)) {
      app.use(express.static(distPath));
      app.get("*", (req, res) => {
        res.sendFile(path.resolve(distPath, "index.html"));
      });
    }
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
