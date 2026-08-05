import { useState, useEffect } from "react";

const API_URL = "http://localhost:5000/api/notes";

function App() {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch existing notes when the page loads
  useEffect(() => {
    async function fetchNotes() {
      try {
        const response = await fetch(API_URL);
        const data = await response.json();
        setNotes(data);
      } catch (err) {
        setError("Could not load notes. Is the server running?");
      } finally {
        setLoading(false);
      }
    }

    fetchNotes();
  }, []);

  async function handleAddNote(e) {
    e.preventDefault();

    if (!title.trim() || !content.trim()) {
      setError("Please enter both a title and content.");
      return;
    }

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, content }),
      });

      if (!response.ok) {
        throw new Error("Failed to add note");
      }

      const newNote = await response.json();
      setNotes((prevNotes) => [...prevNotes, newNote]);
      setTitle("");
      setContent("");
      setError("");
    } catch (err) {
      setError("Could not add note. Is the server running?");
    }
  }

  return (
    <div className="app">
      <h1>MicroNotes</h1>
      <p className="subtitle">A tiny full-stack notes app</p>

      <form className="note-form" onSubmit={handleAddNote}>
        <input
          type="text"
          placeholder="Note title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <textarea
          placeholder="Note content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          rows={3}
        />
        <button type="submit">Add Note</button>
      </form>

      {error && <p className="error">{error}</p>}

      <div className="notes-list">
        {loading ? (
          <p>Loading notes...</p>
        ) : notes.length === 0 ? (
          <p>No notes yet. Add your first note above.</p>
        ) : (
          notes.map((note) => (
            <div className="note-card" key={note.id}>
              <h3>{note.title}</h3>
              <p>{note.content}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default App;
