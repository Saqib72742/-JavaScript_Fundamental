# JavaScript Arrays

This folder contains my JavaScript practice on arrays.

I worked through the basic array concepts first and then practiced different
array methods with strings, numbers and objects.

## What I practiced

- Creating arrays
- Accessing array elements
- Arrays of objects
- Arrays containing different data types
- Array length
- Adding elements with `push()` and `unshift()`
- Removing elements with `pop()` and `shift()`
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
- Creating arrays using `Array.from()`
- Creating a sequence of numbers with `Array.from()`
- `forEach()` with arrays

## Array of Objects

I practiced accessing properties from objects stored inside an array.

```js
const users = [
    { name: "Saqib", age: 21 },
    { name: "Ayan", age: 4 },
    { name: "Anas", age: 5 }
];

console.log(users[2].age);
