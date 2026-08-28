//9
var cities = ["Cairo", "Giza", "Aswan", "Luxor", "Aswan", "Alex"];

console.log(cities);
console.log(cities.length);

//10
console.log(cities[0]);

 console.log(cities[1]);

 console.log(cities[cities.length - 1]);

 //11
cities.push("Hurghada")
console.log(cities);

cities.unshift("Port Said");
 console.log(cities);

//12
cities.pop();
console.log(cities);

cities.shift();
console.log(cities);

//13
var skills = ["HTML", "CSS", "JS", "React"];

console.log(skills.indexOf("JS"));

console.log(skills.includes("Python"));

//14
var items = ["pen", "book", "bag"];

items.forEach(function(item, index) {
    console.log(index, item);
});


//15
var colors = ["red", "green", "blue", "yellow"];

for (var color of colors) {

    if (color === "blue") {
        break;
    }

    console.log(color);
}

//16
let letters = ["A", "B", "C"];

letters.push("D");
letters.push("E");

letters.shift();

console.log(letters);

console.log(letters.length);



