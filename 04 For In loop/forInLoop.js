// For in used with object to get key and their values like that:
let users =
{
    name: "Saqib",
    age: 21,
    gender: "male"
}


for (const key in users) {
    console.log(key);
    console.log(users[key]);
}

// With arrays its gaves index and their value like 

let projects = [
    "Currency Converter",
    "World Clock",
    "Weather App",
    "Netflix Clone",
    "Spotify Clone",
    "Xypher - The Encryption Tool"
]
for (const proj in projects) {
    console.log(`The value on index ${proj} is ${projects[proj]} `);
}