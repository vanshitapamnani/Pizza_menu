// import logo from "./logo.svg";
// import "./App.css";

// function App() {
//   return <h1> Hello React! </h1>;
// }

// export default App;

function sayHi() {
  console.log("👋 sayHi() was called");
  return true;
}

function sayBye() {
  console.log("👋 sayBye() was called");
  return false;
}

// --- AND (&&) ---
console.log("Testing &&:");
console.log(sayHi() && sayBye());
// sayHi runs, returns true → must also check sayBye
// Output:
// 👋 sayHi() was called
// 👋 sayBye() was called
// false

console.log(sayBye() && sayHi());
// sayBye runs, returns false → stops immediately (no sayHi)
// Output:
// 👋 sayBye() was called
// false

// --- OR (||) ---
console.log("\nTesting ||:");
console.log(sayHi() || sayBye());
// sayHi runs, returns true → stops immediately (no sayBye)
// Output:
// 👋 sayHi() was called
// true

console.log(sayBye() || sayHi());
// sayBye runs, returns false → must also check sayHi
// Output:
// 👋 sayBye() was called
// 👋 sayHi() was called
// true
