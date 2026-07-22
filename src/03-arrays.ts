/**
 * 4. ARRAYS
 * Run: tsc  (compiles everything)  then  node dist/03-arrays.js
 */

export {};

// --- Typed arrays ---
const scores: number[] = [90, 85, 77];
const names: string[] = ["Ali", "Sara", "Omar"];
console.log("scores:", scores, "| names:", names);
// scores.push("100"); // ERROR: Argument of type 'string' is not assignable to parameter of type 'number'.

// --- Array of objects ---
type Task = { title: string; done: boolean };

const tasks: Task[] = [
  { title: "Setup project", done: true },
  { title: "Write tests", done: false },
];
console.log("tasks:", tasks);

// --- Tuples ---
let point: [number, number] = [10, 20];
let userRecord: [string, number, boolean] = ["Ali", 25, true];
console.log("point:", point, "| userRecord:", userRecord);
// point = [10, "20"]; // ERROR: Type 'string' is not assignable to type 'number'.

// ============================================================
// TODO Exercises
// ============================================================
// TODO 1: Create a `type Point3D = [number, number, number];` tuple and
//   a variable using it.

type Point3D = [number, number, number];

const myPoint3D: Point3D = [1, 2, 3];

// TODO 2: Create an array `myBooks: Book[]` (reuse the Book type idea
//   from 02-objects.ts) with at least 2 objects.
// reuse Book type

import { Book } from "./02-objects";

const myBooks: Book[] = [
  { title: "Book One", author: "Author A", pages: 200, read: true, isbn: "isbn1" },
  { title: "Book Two", author: "Author B", pages: 150, read: false, isbn: "isbn2" },
];

// TODO 3: Write a one-liner using .filter() to get only the tasks
//   above where done === false.

const incompleteTasks = tasks.filter(task => !task.done);