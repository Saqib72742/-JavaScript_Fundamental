// Simple Array

let projects = [
    "Currency Converter",
    "World Clock",
    "Weather App",
    "Netflix Clone",
    "Spotify Clone",
    "Xypher - The Encryption Tool"
]
console.log(projects);
console.log(projects[0]);
console.log(projects[2]);
console.log(projects[4]);

// Array of Objects as array can store any type of data like string, num, obj anything;
let users = [
    { name: "Saqib", age: 21 },
    { name: "Ayan", age: 4 },
    { name: "Anas", age: 5 }
]
console.log(users);
console.log(users.name);
console.log(users[2].age);


let assets = [
    { name: "mobile", brand: "realme" },
    { name: "laptop", brand: "HP" },
    { name: "bike", brand: "KawaSakiNinja" }
]
console.log(assets[1]);
console.log(assets[1].name);
console.log(assets[2].brand);

// Array with data of different data type :
let data = [
    "Saqib",
    21,
    "CS",
    { Active: true },
    null
]
console.log(data)
console.log(data.type)

// Some Arrays methods/functions are
// Arrays Length
console.log(data.length);

// Adding and removing element to the last of Array
assets.push({ name: "car", brand: "corolla" });
console.log(assets[3]);

data.pop();
console.log(data);

// Adding and removing elements to the start of Array
projects.shift();
console.log(projects);
projects.unshift("Portfolio's");
console.log(projects);


console.log(projects.includes("Spotify Clone"));
console.log(projects.includes("spotify clone"));

console.log(projects.indexOf("World Clock"));
console.log(projects.indexOf("Currency Converter"));
// if there's no value exists answer is -1

// How to find in arrays if there's arrays of objects so,
let user1 = users.find(user1 => user1.name === "Saqib");
console.log(user1)
// if you have to find the index of that user 
let user2 = users.findIndex(user2 => user2.age === 4);
console.log(user2)

// if someone has a specific value
let user3 = users.some(user => user.age >= 18);
console.log(user3);

// if everyone has a specific value
let user4 = users.some(user4 => user4.age <= 25);
console.log(user4);



// Slice(from , to) extracts a specific part of array and makes a new array like
let best = projects.slice(1, 3);
console.log(best);
// Splice changes the original array/cuts out the corresponding value from array
let splice = projects.splice(1, 3);
console.log(splice)


// Concat()
let newArr = assets.concat(users)
console.log(newArr);

// Making a new array using function
let text = "Juice"
const juice = Array.from(text);
console.log(juice)

// Working with Arrays.from() Method

let nums = 123456789;
console.log(Array.from(nums));
const alp = "ABCDEFGHIJKLM";
console.log(Array.from(alp));

console.log(Array.from({ length: 5 }));

let ArrOfNums = Array.from({ length: 10 }, (_, i) => i + 1);
console.log(ArrOfNums);
ArrOfNums.forEach(numb => {
    console.log(`${numb * 5}`);
})



// Practice on Arrays
const skills = [
    "Html",
    "CSS",
    "JS",
    "React",
    "Node JS"
]
console.log(skills.length);
console.log(skills[0]);
let length = skills.length;
console.log(skills[length - 1]);
console.log(skills.includes("JS"));
console.log(skills.includes("Python"));
skills.push("MongoDB")
console.log(skills);
skills.pop();
console.log(skills);
let ind = skills.findIndex(skill => skill == "React");
console.log(ind);

// Practice Session 2 

const Users = [
    { id: 101, name: "Saqib", age: 21, verified: true },
    { id: 102, name: "Ali", age: 17, verified: false },
    { id: 103, name: "Ahmed", age: 20, verified: false },
    { id: 104, name: "Hamza", age: 16, verified: true },

]

let user101 = Users.find(user => user.id == 101);
console.log(user101)
let user103 = Users.findIndex(user => user.id === 103);
console.log(user103);
let userVer = Users.some(user => user.verified);
console.log(userVer);
let userVerAge = Users.every(user => user.age >= 18);
console.log(userVerAge);

let verName = Users.find(user => user.name == "Saqib");
console.log(verName)

let table = Array.from({ length: 5 }, (_, i) => (i + 1) * 5);
console.log(table);

table.forEach((tables, i) => {
    console.log(`5 * ${i + 1} = ${table[i]}`)
})