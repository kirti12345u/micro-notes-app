# micro-notes-app
MicroNotes ---Assignment Report NAME – KIRTI AGRAWAL ROLL NO – 2405110100110 REPSITORY –https://github.com/kirti12345u/micro-notes-app.git  DATE – August 4, 2026

Introduction For this assignment, I built a small notes application called MicroNotes. The main purpose of the project was to understand the basic connection between a frontend and a backend. The app allows a user to enter a note title and content, add the note, and see the saved notes in a list. The notes are stored in a simple JavaScript array on the server while the server is running.

Frontend The frontend is the part of an application that the user directly sees and interacts with. In MicroNotes, React is used for the frontend. It contains the input fields for the title and content, the Add Note button, and the list of saved notes. The frontend sends requests to the backend, receives the note data, and displays it on the page.

Backend The backend is the part of the application that runs on the server and handles data and requests. Node.js and Express are used for the backend in MicroNotes. Notes are stored in a JavaScript array, so the notes are cleared when the server is restarted. The backend provides GET /api/notes to retrieve notes and POST /api/notes to add a new note.

Frontend–Backend Connection The frontend and backend communicate through HTTP requests. When the page loads, the React app sends a GET request and the server returns the current list of notes. When the user clicks the Add Note button, the frontend sends the title and content through a POST request. The server creates the note, stores it in the array, and returns the new note to the frontend.

What Does async/await Actually Do? async/await is a simple way to work with asynchronous operations in JavaScript. Operations such as fetch() do not return their final result immediately, so await waits for the Promise to finish before using its result. This makes the sequence of asynchronous code easier to read and understand. async function getSampleData() { const response = await fetch("https://jsonplaceholder.typicode.com/todos/1"); const data = await response.json(); console.log(data); } getSampleData(); In this example, fetch() requests data from a server. The first await waits for the response to arrive. Then response.json() converts the response into JavaScript data. The same basic pattern is used in MicroNotes when the React frontend fetches notes from the Express backend.

JavaScript Warm-Up Before building the application, I practiced basic JavaScript concepts in warmup.js. The exercises covered variables and data types, functions, arrays with map(), destructuring, template literals, and async/await. These concepts were useful later in the actual application, especially when working with note objects, arrays, and API requests.

API Endpoints Method Endpoint Purpose GET /api/notes Returns all notes stored on the server. POST /api/notes Adds a new note and returns the created note.

Project Structure Folder / File Purpose client/ React frontend client/src/App.jsx Main React component server/server.js Express server, routes, and note storage warmup.js JavaScript warm-up exercises .gitignore Excludes files such as node_modules from Git README.md Project setup and running instructions

One Thing That Was Confusing each other. At first, I understood the React page and the Express server separately, but I was not completely clear about what happened after clicking the Add Note button. I followed the request step by step: the button calls a function, the frontend sends a POST request, Express receives req.body, creates a note and stores it in the array, and then sends the new note back to the frontend. After understanding this flow, the connection between the frontend and backend became much clearer.

App Screenshot The screenshot below should show the actual MicroNotes application running with at least two notes visible in the list. This demonstrates that the Create and Read functionality is working.

Conclusion This assignment helped me understand the basic structure of a full-stack application. I got practical experience with React, Express, REST API requests, fetch(), and async/await. The project is small, but it helped me understand how the frontend communicates with the backend and how data moves between them. In the future, features such as delete, styling, and a real database can be added to the application.
