"use strict";
/**
 * 5. LOOPS
 * Run: tsc  (compiles everything)  then  node dist/04-loops.js
 */
Object.defineProperty(exports, "__esModule", { value: true });
// --- for ---
for (let i = 0; i < 5; i++) {
    console.log("for i =", i);
}
// --- while ---
let n = 0;
while (n < 3) {
    console.log("while n =", n);
    n++;
}
// --- do...while (runs body at least once) ---
let x = 0;
do {
    console.log("do-while x =", x);
    x++;
} while (x < 3);
// --- for...of (iterates VALUES of an array/iterable) ---
const fruits = ["apple", "banana", "mango"];
for (const fruit of fruits) {
    console.log("for-of fruit:", fruit);
}
// --- for...in (iterates KEYS of an object) ---
const config = { env: "dev", debug: true, port: 3000 };
for (const key in config) {
    console.log("for-in key:", key, "=", config[key]);
}
// ============================================================
// TODO Exercises
// ============================================================
// TODO 1: Use a for...of loop to print each character of the string
//   "TypeScript" on its own line.
for (const char of "TypeScript") {
    console.log(char);
}
// TODO 2: Use a while loop to count down from 5 to 1.
let count = 5;
while (count > 0) {
    console.log(count + "...");
    count--;
}
// TODO 3: Use for...in to log every key/value pair of the `fruits`
//   array's indices (arrays are objects too, so this works, but
//   for...of is preferred for arrays — try both and compare output).
for (const index in fruits) {
    console.log(`fruits[${index}] = ${fruits[index]}`);
}
