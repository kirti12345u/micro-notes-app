// server.js
// Express server for MicroNotes.
// Notes are stored in a simple in-memory array, so they are cleared
// whenever the server restarts.

const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// In-memory storage for notes
let notes = [];
let nextId = 1;

// GET /api/notes - returns all notes stored on the server
app.get("/api/notes", (req, res) => {
  res.json(notes);
});

// POST /api/notes - adds a new note and returns the created note
app.post("/api/notes", (req, res) => {
  const { title, content } = req.body;

  if (!title || !content) {
    return res.status(400).json({ error: "Title and content are required." });
  }

  const newNote = {
    id: nextId++,
    title,
    content,
  };

  notes.push(newNote);
  res.status(201).json(newNote);
});

app.listen(PORT, () => {
  console.log(`MicroNotes server running on http://localhost:${PORT}`);
});
