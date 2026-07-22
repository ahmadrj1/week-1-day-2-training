/**
 * 6. FUNCTIONS
 * Run: tsc  (compiles everything)  then  node dist/05-functions.js
 */

export {};

// --- Function types (typed params + return type) ---
function add(a: number, b: number): number {
  return a + b;
}
console.log("add(2, 3) =", add(2, 3));

// --- Optional parameters ---
function greetUser(name: string, title?: string): string {
  return title ? `Hello, ${title} ${name}` : `Hello, ${name}`;
}
console.log(greetUser("Ahmed"));
console.log(greetUser("Ahmed", "Dr."));

// --- Default parameters ---
function power(base: number, exponent: number = 2): number {
  return base ** exponent;
}
console.log("power(4) =", power(4));
console.log("power(2, 3) =", power(2, 3));

// --- Rest parameters ---
function sumAll(...numbers: number[]): number {
  return numbers.reduce((total, num) => total + num, 0);
}
console.log("sumAll(1,2,3,4) =", sumAll(1, 2, 3, 4));

// --- Arrow functions ---
const multiply = (a: number, b: number): number => a * b;
const isEven = (num: number): boolean => num % 2 === 0;
const doubled = [1, 2, 3].map((num: number) => num * 2);
console.log("multiply(3,4) =", multiply(3, 4));
console.log("isEven(6) =", isEven(6));
console.log("doubled:", doubled);

// ============================================================
// TODO Exercises
// ============================================================
// TODO 1: Write a function `subtract(a: number, b: number): number`.

function subtract(a: number, b: number): number {
  return a - b;
}
console.log("subtract(10, 4) =", subtract(10, 4));

// TODO 2: Write an arrow function `formatCurrency` that takes a number
//   and an optional currency symbol (default "$"), returning a string
//   like "$100".

const formatCurrency = (amount: number, currencySymbol: string = "$"): string => {
  return `${currencySymbol}${amount.toFixed(2)}`;
};
console.log("formatCurrency(100) =", formatCurrency(100));
console.log("formatCurrency(100, '€') =", formatCurrency(100, '€'));

// TODO 3: Write `sumEven(...numbers: number[]): number` using rest
//   parameters that sums only the even numbers passed in.

const sumEven = (...numbers: number[]): number => {
  return numbers.filter((n) => n % 2 === 0).reduce((total, n) => total + n, 0);
};
console.log("sumEven(1, 2, 3, 4, 5, 6) =", sumEven(1, 2, 3, 4, 5, 6));
