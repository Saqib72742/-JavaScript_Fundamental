// // const cond = Users.filter((value) => {
//     return value.condition;

// });
// console.log(cond);

const Users = [
    { id: 101, name: "Saqib", age: 21, verified: true },
    { id: 102, name: "Ali", age: 17, verified: false },
    { id: 103, name: "Ahmed", age: 20, verified: false },
    { id: 104, name: "Hamza", age: 16, verified: true },

]
const eligibleUsers = Users.filter((user) => {
    return user.age >= 20;

});
console.log(eligibleUsers);
// While original array remains same 
// Original array
console.log(Users);




//  Real case Scenario of filter() is when you want to get the students who scored more than/at least 70 marks
const students = [
    { name: "Ali", marks: 72 },
    { name: "Saqib", marks: 85 },
    { name: "Ahmed", marks: 58 },
    { name: "Hamza", marks: 91 }
];

const studentsPassed = students.filter((student) => {
    return student.marks >= 70 && student.marks <= 90;
}).map(student => {
    return student.name;
})
console.log(studentsPassed)




// Real world Scenario Usecase
// There's a project Arrat containing info about projects and their completion status
const projects = [
    { name: "Weather App", completed: true },
    { name: "Currency Converter", completed: true },
    { name: "AI Quiz", completed: false },
    { name: "Portfolio", completed: true }
];


// There we analyze the projects and get the completed projects using filter() method
const completedProjects = projects.filter(project => project.completed);
console.log(completedProjects);



// their output will be an array of objects containing the completed projects
[
    { name: "Weather App", completed: true },
    { name: "Currency Converter", completed: true },
    { name: "Portfolio", completed: true }
]


// Here we combine filter() and map() methods to get the names of completed projects 
const completedNames = projects
    .filter(project => project.completed)
    .map(project => project.name);

// [
//     // The output will be following
//     "Weather App",
//     "Currency Converter",
//     "Portfolio"
// ]



// We can also use it for searching

const products = [
    "Desktop Table",
    "Sofa",
    "Laptop",
    "Charger",
    "Mobile",
    "Airpods",
    "Desktop Monitor"
]

const search = "Desk"

const res = products.filter((product) => {
    return product.toLowerCase().includes(search.toLocaleLowerCase())
});
console.log(res);