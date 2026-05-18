const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.resolve(__dirname, 'database.sqlite');
const db = new sqlite3.Database(dbPath);

db.serialize(() => {
  // Subjects Table
  db.run(`CREATE TABLE IF NOT EXISTS subjects (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    daysUntilExam INTEGER NOT NULL,
    difficulty INTEGER NOT NULL,
    remainingHours REAL NOT NULL
  )`);

  // Settings Table (to store dailyHours)
  db.run(`CREATE TABLE IF NOT EXISTS settings (
    key TEXT PRIMARY KEY,
    value TEXT NOT NULL
  )`);

  // Initialize default dailyHours if not present
  db.get("SELECT value FROM settings WHERE key = 'dailyHours'", (err, row) => {
    if (!row) {
      db.run("INSERT INTO settings (key, value) VALUES ('dailyHours', '4')");
    }
  });
});

module.exports = db;
