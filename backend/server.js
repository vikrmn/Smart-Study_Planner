const express = require('express');
const cors = require('cors');
const db = require('./db');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// Fetch all data (subjects + settings)
app.get('/api/data', (req, res) => {
  db.all("SELECT * FROM subjects", [], (err, subjects) => {
    if (err) return res.status(500).json({ error: err.message });
    
    db.get("SELECT value FROM settings WHERE key = 'dailyHours'", (err, row) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ subjects, dailyHours: parseFloat(row.value) });
    });
  });
});

// Add a subject
app.post('/api/subjects', (req, res) => {
  const { id, name, daysUntilExam, difficulty, remainingHours } = req.body;
  db.run(
    "INSERT INTO subjects (id, name, daysUntilExam, difficulty, remainingHours) VALUES (?, ?, ?, ?, ?)",
    [id, name, daysUntilExam, difficulty, remainingHours],
    (err) => {
      if (err) return res.status(500).json({ error: err.message });
      res.status(201).json({ message: "Subject added" });
    }
  );
});

// Update a subject (remaining hours)
app.put('/api/subjects/:id', (req, res) => {
  const { remainingHours } = req.body;
  db.run(
    "UPDATE subjects SET remainingHours = ? WHERE id = ?",
    [remainingHours, req.params.id],
    (err) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ message: "Subject updated" });
    }
  );
});

// Delete a subject
app.delete('/api/subjects/:id', (req, res) => {
  db.run("DELETE FROM subjects WHERE id = ?", req.params.id, (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Subject deleted" });
  });
});

// Update settings (dailyHours)
app.put('/api/settings', (req, res) => {
  const { dailyHours } = req.body;
  db.run(
    "UPDATE settings SET value = ? WHERE key = 'dailyHours'",
    [dailyHours.toString()],
    (err) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ message: "Settings updated" });
    }
  );
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
