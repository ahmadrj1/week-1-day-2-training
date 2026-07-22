"use strict";
/**
 * 8. OBJECT METHODS
 * Run: tsc  (compiles everything)  then  node dist/07-object-methods.js
 */
Object.defineProperty(exports, "__esModule", { value: true });
const product = { id: 1, name: "Laptop", price: 1200 };
// --- Object.keys() ---
console.log("Object.keys:", Object.keys(product));
// --- Object.values() ---
console.log("Object.values:", Object.values(product));
// --- Object.entries() ---
for (const [key, value] of Object.entries(product)) {
    console.log(`Object.entries -> ${key}: ${value}`);
}
// ============================================================
// TODO Exercises
// ============================================================
// TODO 1: Use Object.keys() on a new object of your own and log the
//   number of keys it has (hint: .length).
const myObject = { a: 1, b: 2, c: 3 };
console.log("Number of keys in myObject:", Object.keys(myObject).length);
// TODO 2: Use Object.entries() combined with .filter() to get only the
//   entries of `product` whose value is a number.
const numericEntries = Object.entries(product).filter(([value]) => typeof value === "number");
console.log("Numeric entries in product:", numericEntries);
