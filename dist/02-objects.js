"use strict";
/**
 * 3. OBJECTS
 * Run: tsc  (compiles everything)  then  node dist/02-objects.js
 */
Object.defineProperty(exports, "__esModule", { value: true });
const emp1 = { name: "Sara", age: 28, isManager: false };
console.log("emp1:", emp1);
const emp2 = {
    name: "Bilal",
    address: { city: "Lahore", country: "Pakistan" },
};
console.log("emp2:", emp2);
const e1 = { name: "Hina" };
const e2 = { name: "Omar", phone: "0300-1234567" };
console.log("e1:", e1, "| e2:", e2);
const e3 = { employeeId: 1001, name: "Zara" };
e3.name = "Zara Khan"; // OK, not readonly
console.log("e3:", e3);
// TODO 2: Create a const `myBook: Book` using that type.
const myBook = {
    title: "book1",
    author: "greatest man alive",
    pages: 1400,
    isbn: "isbn1"
    // read is optional
};
// TODO 3: Add a `readonly isbn: string` field to `Book` and try (and fail)
//   to reassign it after creation.
const myBook1 = {
    title: "book1",
    author: "greatest man alive",
    pages: 1400,
    read: true,
    isbn: "test"
};
// myBook1.isbn = "hehe" // ERROR: Cannot assign to 'isbn' because it is a read-only property.
console.log(myBook, myBook1);
