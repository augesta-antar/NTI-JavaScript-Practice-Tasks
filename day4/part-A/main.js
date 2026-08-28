//1
var car = {brand: "Toyota", model: "Corolla", year: 2025, color: "red"};

console.log(car);

//2
console.log(car.brand);

console.log(car["year"]);

//3
car.color = "black";

car.price = 23000;

console.log(car);

//4
delete car.year;

console.log(car.year);

//5
var student = { "student-name" : "Sara", age: 20};
console.log(student["student-name"]);

//6
var book = { title: "JavaScript Basics",
    author: { firstName: "Ahmed", lastName: "Ali" }
};
console.log(book.author.lastName);

//7
var person = { name: "Ali", age: 25, city: "Cairo" };
console.log(Object.keys(person));

console.log(Object.values(person));

console.log(person.hasOwnProperty("job"));

//8
var settings = { theme: "dark", lang: "en" };

Object.freeze(settings);

settings.theme = "light";

settings.fontSize = 16;

console.log(settings);

// Object.freeze() makes the object read-only
// so stay dark and not change fontsize



