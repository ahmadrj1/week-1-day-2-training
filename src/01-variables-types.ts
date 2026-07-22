/**
 * 2. VARIABLES & TYPES
 * Run: tsc  (compiles everything)  then  node dist/01-variables-types.js
 */

export {};

// --- const vs let ---
const pi = 3.14159;      // cannot be reassigned
let score = 0;             // can be reassigned
score = score + 10;
console.log("pi:", pi, "| score:", score);
// pi = 3.14; // ERROR: Cannot assign to 'pi' because it is a constant.

// --- Primitive types ---
let userName: string = "Ali";
let age: number = 25;
let isActive: boolean = true;
let empty: null = null;
let missing: undefined = undefined;
let anything: any = 42; // avoid "any" when possible
console.log({ userName, age, isActive, empty, missing, anything });

// --- Type inference ---
let city = "Lahore";   // inferred as string, no annotation needed
let count = 5;          // inferred as number
console.log("Inferred:", city, count);
// city = 10; // ERROR: Type 'number' is not assignable to type 'string'.

// --- Type aliases ---
type ID = string | number; // union type: string OR number
let userId: ID = 101;
let orderId: ID = "ORD-2026-01";
console.log("IDs:", userId, orderId);

// ============================================================
// TODO Exercises
// ============================================================
// TODO 1: Declare `let temperature` with an explicit number type and
//   assign it a value.

let temperature: number = 42;

// TODO 2: Create a type alias `Status` that is a union of the string
//   literals "active" | "inactive" | "pending", and declare a variable
//   using it.

type Status = "active" | "inactive" | "pending";
let myStatus: Status = "active";