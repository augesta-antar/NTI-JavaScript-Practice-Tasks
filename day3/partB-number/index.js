//8
var num ="45.8";
var realNumber = Number(num);

console.log(realNumber);

//9
var number = 7.6;

console.log(Math.round(number));

console.log(Math.floor(number));

console.log(Math.ceil(number));


//10
console.log(Math.max(12, 5, 28,9));

console.log(Math.min(12, 5, 28,9));

//11
var randomNumber = Math.floor(Math.random() * 20);

console.log(randomNumber);

//12
var price = 19.4567;

console.log(price.toFixed(2));

//13
var  num1 = Math.floor(Math.random() * 50);
var num2 = Math.floor(Math.random() * 50);
var num3 = Math.floor(Math.random() * 50);
var num4 = Math.floor(Math.random() * 50);
var num5 = Math.floor(Math.random() * 50);

// console.log(num1, num2, num3, num4, num5);

var smallest = Math.min(num1, num2, num3, num4, num5);

var largest = Math.max(num1, num2, num3, num4, num5);

var average = (num1 + num2 + num3 + num4 + num5) / 5;

console.log(smallest);

console.log(largest);

console.log(average.toFixed(2));