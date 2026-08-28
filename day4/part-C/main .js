//17
var fruits = ["apple", "banana", "cherry"];

var upperFruits = fruits.map(function(fruit) {
    return fruit.toUpperCase();
});

console.log(upperFruits);

console.log(fruits);

//18
var numbers = [10, 55, 30, 80, 45, 90];

var result = numbers.filter(function(number) {
    return number > 50;
});

console.log(result);

//19
var cities = ["Cairo", "Giza", "Alex", "Aswan"];

var city = cities.find(function(city) {

    return city.startsWith("A");
});

var index = cities.findIndex(function(city) {
    return city.startsWith("A");
});

console.log(city);

console.log(index);

//20
var letters = ["a", "b", "c", "d", "e"];

var copy = letters.slice(1, 4);

console.log(copy);
console.log(letters);


//21
var words = ["one", "two", "three", "four", "five"];

var removed = words.splice(1, 2);

console.log(removed);
console.log(words);

//22
var nums = [40, 100, 1, 5, 25];

nums.sort(function(a, b) {
    return a - b;
});

console.log(nums);

//23
var ages = [16, 21, 17, 19];

var someAdults = ages.some(function(age) {

    return age >= 18;
});

var everyAdult = ages.every(function(age) {

    return age >= 18;
});

console.log(someAdults);
console.log(everyAdult);

//24
var prices = [5, 10, 15, 20];

var total = prices.reduce(function(sum, price) {

    return sum + price;
}, 0);

console.log(total);