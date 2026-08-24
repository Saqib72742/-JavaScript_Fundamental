// Understanding Loops



// forEach used to iterate through an array
const numb = [10, 20, 30, 40, 50];
numb.forEach((num) => {
    console.log(num);
})

const names = ["Saqib", "Ayan", "Anas", "Ali"]
names.forEach((name, ind) => {
    console.log(`The name of person ${ind + 1} is ${name}`);
})

// Use of forEach in real world scenario
const skills = [
    "HTML",
    "CSS",
    "JS",
    "React",
    "Node.js"
]

let elem = document.querySelector("ul");

elem.style.backgroundColor = "red";
skills.forEach(skill => {
    const li = document.createElement("li");
    li.textContent = skill;
    elem.appendChild(li);

})

// Practice for forEach with Arrays
let assets = [
    { name: "mobile", brand: "realme", price: 30000 },
    { name: "laptop", brand: "HP", price: 70000 },
    { name: "bike", brand: "KawaSakiNinja", price: 280000 }
]
let total = 0;
assets.forEach((asset, i) => {
    console.log(`${asset.name} is made by ${asset.brand} and worths around ${asset.price}`);
    total = total + asset.price;
})
console.log(`The total assets worth is ${total}`);
