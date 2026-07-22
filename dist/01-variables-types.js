"use strict";
/**
 * 2. VARIABLES & TYPES
 * Run: tsc  (compiles everything)  then  node dist/01-variables-types.js
 */
Object.defineProperty(exports, "__esModule", { value: true });
// --- const vs let ---
const pi = 3.14159; // cannot be reassigned
let score = 0; // can be reassigned
score = score + 10;
console.log("pi:", pi, "| score:", score);
// pi = 3.14; // ERROR: Cannot assign to 'pi' because it is a constant.
// --- Primitive types ---
let userName = "Ali";
let age = 25;
let isActive = true;
let empty = null;
let missing = undefined;
let anything = 42; // avoid "any" when possible
console.log({ userName, age, isActive, empty, missing, anything });
// --- Type inference ---
let city = "Lahore"; // inferred as string, no annotation needed
let count = 5; // inferred as number
console.log("Inferred:", city, count);
let userId = 101;
let orderId = "ORD-2026-01";
console.log("IDs:", userId, orderId);
// ============================================================
// TODO Exercises
// ============================================================
// TODO 1: Declare `let temperature` with an explicit number type and
//   assign it a value.
let temperature = 42;
let myStatus = "active";
