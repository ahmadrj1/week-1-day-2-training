"use strict";
/**
 * 4. ARRAYS
 * Run: tsc  (compiles everything)  then  node dist/03-arrays.js
 */
Object.defineProperty(exports, "__esModule", { value: true });
// --- Typed arrays ---
const scores = [90, 85, 77];
const names = ["Ali", "Sara", "Omar"];
console.log("scores:", scores, "| names:", names);
const tasks = [
    { title: "Setup project", done: true },
    { title: "Write tests", done: false },
];
console.log("tasks:", tasks);
// --- Tuples ---
let point = [10, 20];
let userRecord = ["Ali", 25, true];
console.log("point:", point, "| userRecord:", userRecord);
const myPoint3D = [1, 2, 3];
const myBooks = [
    { title: "Book One", author: "Author A", pages: 200, read: true, isbn: "isbn1" },
    { title: "Book Two", author: "Author B", pages: 150, read: false, isbn: "isbn2" },
];
// TODO 3: Write a one-liner using .filter() to get only the tasks
//   above where done === false.
const incompleteTasks = tasks.filter(task => !task.done);
