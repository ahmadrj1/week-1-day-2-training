/**
 * 3. OBJECTS
 * Run: tsc  (compiles everything)  then  node dist/02-objects.js
 */

export {};

// --- Typed objects ---
type Employee = {
  name: string;
  age: number;
  isManager: boolean;
};

const emp1: Employee = { name: "Sara", age: 28, isManager: false };
console.log("emp1:", emp1);

// --- Nested objects ---
type Address = {
  city: string;
  country: string;
};

type EmployeeWithAddress = {
  name: string;
  address: Address; // nested type
};

const emp2: EmployeeWithAddress = {
  name: "Bilal",
  address: { city: "Lahore", country: "Pakistan" },
};
console.log("emp2:", emp2);

// --- Optional properties ---
type EmployeeOptionalPhone = {
  name: string;
  phone?: string; // may be omitted
};

const e1: EmployeeOptionalPhone = { name: "Hina" };
const e2: EmployeeOptionalPhone = { name: "Omar", phone: "0300-1234567" };
console.log("e1:", e1, "| e2:", e2);

// --- Readonly properties ---
type EmployeeWithId = {
  readonly employeeId: number;
  name: string;
};

const e3: EmployeeWithId = { employeeId: 1001, name: "Zara" };
e3.name = "Zara Khan"; // OK, not readonly
console.log("e3:", e3);
// e3.employeeId = 2002; // ERROR: Cannot assign to 'employeeId' because it is read-only.

// ============================================================
// TODO Exercises
// ============================================================
// TODO 1: Declare a type alias `Book` with typed properties:
//   title (string), author (string), pages (number), read (boolean, optional)

type Book = {
  title: string;
  author: string;
  pages: number;
  read?: boolean;
  readonly isbn: string;
}

// TODO 2: Create a const `myBook: Book` using that type.

const myBook: Book = {
  title: "book1",
  author: "greatest man alive",
  pages: 1400,
  isbn: "isbn1"
  // read is optional
}

// TODO 3: Add a `readonly isbn: string` field to `Book` and try (and fail)
//   to reassign it after creation.

const myBook1: Book = {
  title: "book1",
  author: "greatest man alive",
  pages: 1400,
  read: true,
  isbn: "test"
}

// myBook1.isbn = "hehe" // ERROR: Cannot assign to 'isbn' because it is a read-only property.

console.log(myBook, myBook1);

export { Book }; // export for use in other files