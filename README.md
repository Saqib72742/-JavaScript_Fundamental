# JavaScript Fundamentals

A structured collection of my JavaScript learning and practice, starting from the fundamentals and gradually moving toward modern JavaScript concepts.

This repository contains practical examples, exercises, and small experiments that I write while learning JavaScript. The goal is to build a strong understanding of JavaScript fundamentals before moving into advanced topics, frameworks, and larger applications.

---

## Learning Approach

The topics are organized in a progressive sequence.

For each topic, I focus on:

- Understanding the core concept
- Learning the syntax
- Understanding how and why it is used
- Seeing practical examples
- Practicing with simple and challenging problems
- Understanding its use in modern JavaScript
- Comparing related concepts where necessary
- Writing my own examples instead of only following tutorials

---

# JavaScript Learning Roadmap

## 01. Arrays

Arrays are one of the most important data structures in JavaScript.

Topics covered:

- Creating arrays
- Accessing array elements
- Array indexes
- Updating elements
- Array `length`
- Arrays containing different data types
- Arrays of objects
- `push()`
- `pop()`
- `shift()`
- `unshift()`
- `includes()`
- `indexOf()`
- `find()`
- `findIndex()`
- `some()`
- `every()`
- `slice()`
- `splice()`
- `concat()`
- `Array.from()`
- Creating arrays from strings
- Creating arrays with a specific length
- Using `Array.from()` with a mapping function
- Practical array exercises

---

## 02. forEach()

`forEach()` is used to execute a function for every element of an array.

Topics covered:

- Basic `forEach()` syntax
- Iterating through arrays
- Accessing elements
- Accessing indexes
- Using normal functions
- Using arrow functions
- Working with arrays of objects
- Performing calculations on each element
- Understanding callbacks through `forEach()`

---

## 03. for...of

The `for...of` loop is used to iterate over iterable values such as arrays and strings.

Topics covered:

- Basic syntax
- Iterating through arrays
- Iterating through strings
- Accessing values directly
- Difference between `for...of` and traditional `for` loops
- Difference between `for...of` and `for...in`

---

## 04. for...in

The `for...in` loop is mainly used to iterate over the enumerable properties of objects.

Topics covered:

- Basic syntax
- Iterating through objects
- Accessing object properties
- Accessing object values
- Using `Object.keys()`
- Using `Object.values()`
- Using `Object.entries()`
- Difference between `for...in` and `for...of`
- Appropriate and inappropriate use cases

---

## 05. map()

`map()` is used to transform the elements of an array and return a new array.

Topics covered:

- Basic `map()` syntax
- Transforming array elements
- Returning values
- Using arrow functions
- Working with arrays of objects
- Extracting specific properties
- Performing calculations
- Difference between `map()` and `forEach()`
- Practical data transformation

---

## 06. filter()

`filter()` is used to create a new array containing elements that satisfy a condition.

Topics covered:

- Basic `filter()` syntax
- Filtering numbers
- Filtering strings
- Filtering objects
- Conditional filtering
- Multiple conditions
- Filtering real-world data
- Difference between `filter()` and `find()`
- Difference between `filter()` and `map()`

---

## 07. reduce()

`reduce()` is used to process an array and reduce it to a single accumulated value.

Topics covered:

- Basic `reduce()` syntax
- Accumulator
- Current value
- Initial value
- Calculating totals
- Finding accumulated results
- Working with arrays of objects
- Grouping and transforming data
- Practical use cases
- Understanding when `reduce()` is appropriate

---

# DOM and Browser JavaScript

After completing the core array and iteration concepts, the learning path moves toward JavaScript in the browser.

## 08. DOM — Document Object Model

The DOM allows JavaScript to interact with and modify HTML documents.

Topics covered:

- What the DOM is
- DOM tree
- HTML elements as objects
- `document`
- `getElementById()`
- `getElementsByClassName()`
- `getElementsByTagName()`
- `querySelector()`
- `querySelectorAll()`
- Changing text
- Changing HTML
- Changing CSS
- Changing attributes
- Creating elements
- Adding elements
- Removing elements
- Traversing the DOM
- Practical DOM manipulation

---

## 09. BOM — Browser Object Model

The BOM provides JavaScript access to browser-related functionality.

Topics covered:

- `window`
- `location`
- `history`
- `navigator`
- `screen`
- Browser information
- URL manipulation
- Browser navigation
- Timers
- `setTimeout()`
- `setInterval()`
- Practical browser interactions

---

# Browser Events

## 10. Event Handling

Events allow JavaScript to respond to user and browser actions.

Topics covered:

- What events are
- Click events
- Mouse events
- Keyboard events
- Form events
- Input events
- `addEventListener()`
- Event handlers
- Event objects
- Event target
- Event propagation
- Bubbling
- Capturing
- Preventing default behavior
- Practical interactive web interfaces

---

# Functions and Asynchronous JavaScript

## 11. Callbacks

Callbacks are functions passed to other functions to be called later or during a particular operation.

Topics covered:

- What callbacks are
- Passing functions as arguments
- Named callback functions
- Anonymous callback functions
- Arrow function callbacks
- Synchronous callbacks
- Asynchronous callbacks
- Callbacks with array methods
- Callbacks with browser events
- Callback-based APIs
- Callback nesting
- Callback hell
- Why modern JavaScript introduced better asynchronous patterns

Callbacks are still used in modern JavaScript, so they will be studied properly rather than treated as an outdated concept.

---

## 12. Promises

Promises provide a structured way to handle asynchronous operations.

Topics covered:

- What a Promise is
- Promise states
- `pending`
- `fulfilled`
- `rejected`
- Creating Promises
- `resolve()`
- `reject()`
- `.then()`
- `.catch()`
- `.finally()`
- Promise chaining
- Handling errors
- Practical asynchronous operations

---

## 13. async / await

`async/await` provides a cleaner syntax for working with Promises.

Topics covered:

- `async` functions
- `await`
- Promise-based operations
- Error handling with `try...catch`
- Sequential asynchronous operations
- Multiple asynchronous operations
- `Promise.all()`
- API requests
- Practical asynchronous programming

---

# Additional JavaScript Fundamentals

As the learning progresses, additional fundamental concepts will also be covered where they are necessary for understanding modern JavaScript.

## Functions

- Function declarations
- Function expressions
- Arrow functions
- Parameters
- Arguments
- Return values
- Default parameters
- Rest parameters
- Scope
- Local and global variables
- Higher-order functions

## Objects

- Creating objects
- Properties
- Methods
- Accessing properties
- Updating properties
- Nested objects
- Object destructuring
- Object spread
- `Object.keys()`
- `Object.values()`
- `Object.entries()`

## Strings

- String properties
- Common string methods
- Template literals
- String interpolation
- Searching and modifying strings

## Modern JavaScript Syntax

- `let`
- `const`
- Template literals
- Destructuring
- Spread operator
- Rest parameters
- Optional chaining
- Nullish coalescing
- Default parameters
- Modules

---

# Error Handling

Topics will include:

- Common JavaScript errors
- `try...catch`
- `throw`
- `finally`
- Handling errors from asynchronous operations
- Debugging JavaScript code

---

# Working With APIs

After understanding asynchronous JavaScript, API usage will be practiced.

Topics include:

- What an API is
- HTTP requests
- `fetch()`
- GET requests
- POST requests
- JSON
- Parsing responses
- Handling API errors
- Using APIs in web applications
- Working with real-world API data

---

# Learning Progress

- [x] Arrays
- [ ] forEach()
- [ ] for...of
- [ ] for...in
- [ ] map()
- [ ] filter()
- [ ] reduce()
- [ ] DOM
- [ ] BOM
- [ ] Event Handling
- [ ] Callbacks
- [ ] Promises
- [ ] async/await
- [ ] Functions and advanced function concepts
- [ ] Objects
- [ ] Modern JavaScript syntax
- [ ] Error Handling
- [ ] APIs
- [ ] JavaScript Modules

The checklist will be updated as each topic is completed.

---

# Repository Structure

Each major topic is kept in its own folder so that the learning process and Git history remain organized.

Example:

```text
javascript-fundamentals/
│
├── 01-arrays/
│   ├── index.html
│   └── script.js
│
├── 02-forEach/
│   ├── index.html
│   └── script.js
│
├── 03-for-of/
│   ├── index.html
│   └── script.js
│
├── 04-for-in/
│   ├── index.html
│   └── script.js
│
├── 05-map/
│   ├── index.html
│   └── script.js
│
├── 06-filter/
│   ├── index.html
│   └── script.js
│
├── 07-reduce/
│   ├── index.html
│   └── script.js
│
├── 08-dom/
│   ├── index.html
│   └── script.js
│
└── README.md
