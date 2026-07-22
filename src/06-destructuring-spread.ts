/**
 * 7. DESTRUCTURING & SPREAD
 * Run: tsc  (compiles everything)  then  node dist/06-destructuring-spread.js
 */

export {};

// --- Object destructuring ---
const user = { name: "Ayesha", age: 30, city: "Karachi" };
const { name, age: userAge } = user;
console.log("destructured:", name, userAge);

const { city: userCity, country = "Pakistan" } = user as { city: string; country?: string };
console.log("with rename + default:", userCity, country);

// --- Array destructuring ---
const coordinates: [number, number] = [12, 45];
const [x1, y1] = coordinates;
console.log("coordinates:", x1, y1);

const [first, second, ...rest] = [10, 20, 30, 40];
console.log("first:", first, "second:", second, "rest:", rest);

// --- Spread — objects ---
const base = { theme: "dark", fontSize: 14 };
const custom = { ...base, fontSize: 16 };
console.log("spread object:", custom);

// --- Spread — arrays ---
const nums1 = [1, 2, 3];
const nums2 = [4, 5];
const combined = [...nums1, ...nums2];
console.log("spread array:", combined);

// ============================================================
// TODO Exercises
// ============================================================
// TODO 1: Destructure `city` and `country` out of an object literal
//   of your own, with `country` defaulting to "Pakistan".

const locationData: { city: string; country1?: string } = { city: "Lahore" };

const { city, country1 = "Pakistan" } = locationData;

console.log(city);
console.log(country1);

// TODO 2: Use the spread operator to copy one book object (from
//   02-objects.ts) with `read` set to true, without mutating the
//   original.

import { Book } from "./02-objects";

const originalBook: Book = {
  title: "Original Book",
  author: "Author Name",
  pages: 300,
  read: false,
  isbn: "isbn1"
};

const updatedBook: Book = {
  ...originalBook,
  read: true
};

// TODO 3: Given const nums = [5, 10, 15], destructure the first value
//   into `firstNum` and the rest into `remaining`.

const nums = [5, 10, 15];
const [firstNum, ...remaining] = nums;
console.log("firstNum:", firstNum, "remaining:", remaining);
