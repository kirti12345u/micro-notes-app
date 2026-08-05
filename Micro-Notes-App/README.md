# MicroNotes

A small full-stack notes app built with React (frontend) and Node.js + Express (backend).
Notes are stored in an in-memory array on the server, so they reset when the server restarts.

## Project Structure

```
Micro-Notes-App/
├── client/             React frontend (Vite)
│   ├── src/
│   │   ├── App.jsx     Main React component
│   │   ├── main.jsx    React entry point
│   │   └── index.css   Basic styling
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── server/             Express backend
│   ├── server.js       Express server, routes, and note storage
│   └── package.json
├── warmup.js           JavaScript warm-up exercises
├── .gitignore
└── README.md
```

## API Endpoints

| Method | Endpoint       | Purpose                                  |
|--------|----------------|-------------------------------------------|
| GET    | /api/notes     | Returns all notes stored on the server.   |
| POST   | /api/notes     | Adds a new note and returns the created note. |

## Running the app

### 1. Start the backend

```bash
cd server
npm install
npm start
```

The server runs on http://localhost:5000

### 2. Start the frontend (in a new terminal)

```bash
cd client
npm install
npm run dev
```

The frontend runs on http://localhost:5173 and talks to the backend at http://localhost:5000.

### 3. Run the warm-up exercises (optional)

```bash
node warmup.js
```

## How it works

1. When the page loads, the React app sends a `GET /api/notes` request and the server returns the current list of notes.
2. When the user fills in a title and content and clicks **Add Note**, the frontend sends a `POST /api/notes` request with the note data.
3. The server creates the note, pushes it into the in-memory array, and returns the new note to the frontend.
4. The frontend adds the returned note to its list, so the UI updates immediately.
