

const names = ["Saqib", "Ayan", "Anas", "Ali"]
names.forEach((name, ind) => {
    console.log(`The name of person ${ind + 1} is ${name}`);
})


// Working with forOf Loop

const skills = ["HTML", "CSS", "JS", "React", "Node.js"];
for (const skill of skills) {
    console.log(`I have ${skill} skill`);
}
// There's must be 'const' inside for of loop
isNumGreaeterThanZero = true
const str = "rsa42l20j2f4n6";
for (const ch of str) {
    if (!isNaN(ch)) {
        console.log(ch);
        if (ch <= 0) {
            isNumGreaeterThanZero = false;
            break;
        }

    }
}
if (isNumGreaeterThanZero) {
    console.log("All numbers are greater than zero");
}
else {
    console.log("All numbers are not greater than zero");
}

// forOf for arrays of objects
let users = [
    { name: "Saqib", age: 21 },
    { name: "Ayan", age: 4 },
    { name: "Anas", age: 5 }
]

let total = 0;
for (const user of users) {
    console.log(`His name is ${user.name} & he's ${user.age} years old`);
    total = total + user.age;
    if (user.age >= 20) {
        console.log("Congratulations! " + user.name + " You may eligible for driving");
    }
}
console.log(`The total age of all users is ${total}`);

