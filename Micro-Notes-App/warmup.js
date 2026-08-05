// warmup.js
// JavaScript warm-up exercises done before building MicroNotes.
// Covers: variables & data types, functions, arrays with map(),
// destructuring, template literals, and async/await.

// 1. Variables and data types
const appName = "MicroNotes";
let noteCount = 0;
const isRunning = true;

console.log(`App name: ${appName}, running: ${isRunning}`);

// 2. Functions
function createNote(title, content) {
  return {
    id: Date.now(),
    title,
    content,
  };
}

const note1 = createNote("Groceries", "Milk, eggs, bread");
console.log("Created note:", note1);

// 3. Arrays with map()
const notes = [
  createNote("Groceries", "Milk, eggs, bread"),
  createNote("Workout", "Legs day"),
  createNote("Ideas", "Build a notes app"),
];

const titles = notes.map((note) => note.title);
console.log("Note titles:", titles);

// 4. Destructuring
const { title, content } = note1;
console.log(`Destructured -> title: ${title}, content: ${content}`);

const [firstNote, secondNote] = notes;
console.log("First note title:", firstNote.title);
console.log("Second note title:", secondNote.title);

// 5. Template literals
notes.forEach((n) => {
  console.log(`Note #${n.id}: "${n.title}" - ${n.content}`);
});

// 6. async/await
async function getSampleData() {
  const response = await fetch("https://jsonplaceholder.typicode.com/todos/1");
  const data = await response.json();
  console.log("Sample fetched data:", data);
}

// Only run the fetch example if fetch is available (Node 18+)
if (typeof fetch === "function") {
  getSampleData().catch((err) => {
    console.log("Could not fetch sample data (no internet access?):", err.message);
  });
} else {
  console.log("fetch() is not available in this Node version.");
}
