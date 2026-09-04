// 1. wihout strict mode
function createVariable() { 
    x = 10;
}
createVariable();

Console.log(x);

 // Output: 10  Because x is created as a global variable without strict mode, it can be accessed outside the function.

 // 2. with strict mode
 function createVariable() { 
    "use strict";
    x = 10;

}
createVariable();

Console.log(x);
// output: ReferenceError: x is not defind . bec, In strict mode, assigning a value to an undeclared variable is not allowed.

// 3.delete
function testDelete() { 
    "use strict";
    var localVar = "test";

    try {
        delete localVar;
     } catch (error) {
        console.log(Error); // Output: Error: Cannot delete local variable 'localVar' , bec n strict mode, deleting a declared variable is not allowed. 
     } // typeError
     var user = { name: "John" };
     delete user.name;
     console.log(user ); // Output: {}  The property 'name' is deleted successfully.
}
testDelete();

//4.Predict the output
console.log(x); //undefined
var x = 10;
console.log(x); //10

//5. Predict the output
// Case 1
sayHi(); // Output: Hi  Because function declarations are hoisted to the top of their scope, so the function can be called before its declaration.
function sayHi() {
console.log("Hi");
}
// Case 2
sayBye(); // Output: TypeError: sayBye is not a function  Because function expressions are not hoisted, so the function cannot be called before its declaration.
var sayBye = function () {
console.log("Bye");
};

//6.  Predict the output of this code and explain using the TDZ idea:
console.log(a);
let a = 5;
 // Output: ReferenceError: Cannot access 'a' before initialization. Because the variable 'a' is declared using 'let', it is in the temporal dead zone (TDZ) from the start of the block until its declaration is evaluated. Accessing it before its declaration results in a ReferenceError.

//7. Predict the output

var n = 1;
function demo() {
  console.log(n); // Output: undefined  Because the variable 'n' is declared using 'var' inside the function, it is hoisted to the top of the function scope. However, its value is not assigned until the line 'var n = 2;' is executed. Therefore, when 'console.log(n);' is called, 'n' is in the temporal dead zone and has not been assigned a value yet, resulting in 'undefined'.
  var n = 2;
  console.log(n); // Output: 2  After the line 'var n = 2;' is executed, the variable 'n' is assigned the value 2. Therefore, when 'console.log(n);' is called again, it outputs 2.
}
demo();
console.log(n);

//8
function testVar(){
    if(true){
        var x = 10;
    }
    console.log(x); // Output: 10  Because 'var' has function scope, the variable 'x' is accessible outside the 'if' block within the same function.
}
testVar();

//9 
if (true) {
    let a = 20;
    const b = 30;
    console.log(a); // Output: 20  The variable 'a' is declared using 'let' and is accessible within the block scope.
    console.log(b); // Output: 30  The variable 'b' is declared using 'const' and is accessible within the block scope.
}
confirm.log(a); // Output: ReferenceError: a is not defined  The variable 'a' is declared using 'let' and is not accessible outside the block scope.
confirm.log(b); // Output: ReferenceError: b is not defined  The variable 'b' is declared using 'const' and is not accessible outside the block scope.

//10. re-declaration
var x = 5;
var x = 10;
console.log(x); // Output: 10  Because 'var' allows redeclaration of variables, the second declaration of 'x' overwrites the first one, resulting in the final value of 10 being logged to the console.

let y = 15;
// let y = 20; // Output: SyntaxError: Identifier 'y' has already been declared  Because 'let' does not allow redeclaration of variables within the same scope, attempting to declare 'y' again results in a syntax error.
console.log(y); // Output: 15  The value of 'y' remains 15 since the second declaration was not allowed.

//11
const student = { name: "jojo", age: 20 , city: "cairo"};

student.age = 21;
console.log(student);

student.grade = "A";
console.log(student);

delete student.city;
console.log(student);

try {
    student = { name: "tota", age:22};
}catch (error) {
    console.log(error); // Output: TypeError: Assignment to constant variable.  Because 'student' is declared as a constant, attempting to reassign it to a new object results in a TypeError.
}  // ميتفعش اغير ال reference بتاعه لكن اقدر اغير القيم اللي جوه ال object


//12 array
const numbers = [1, 2, 3];
numbers.push(4);
numbers[0] = 10; //change

try {
    numbers = [5, 6, 7]; // Attempting to reassign the constant array
}catch (error) {
    console.log(error); // Output: TypeError: Assignment to constant variable.  Because 'numbers' is declared as a constant, attempting to reassign it to a new array results in a TypeError.
}

//13.Which of these is valid?
var d; //valid
let b; //vaild
//const c; // invaild 

// var and let can be declared without an initial value
// const must be initialized when declared. const c = 10;

//14
 var g1 = "var global";
 let g2 = "let global";
 const g3 ="const global";

console.log(window.g1); // Output: "var global"  Because 'var' declarations are hoisted to the global scope and become properties of the global object (window in browsers), so 'g1' can be accessed as a property of 'window'.
console.log(window.g2); // Output: undefined  Because 'let' declarations are block-scoped and do not become properties of the global object, so 'g2' is not accessible as a property of 'window'.
console.log(window.g3); // Output: undefined  Because 'const' declarations are block-scoped and do not become properties of the global object, so 'g3' is not accessible as a property of 'window'.

//15
//const handlers = {};
for (var i = 0; i < 3; i++) {
  handlers["fn" + i] = function () {
    return "index: " + i;
  };
}
console.log(handlers.fn0());
console.log(handlers.fn2());

//index: 3
//index: 3 عشان var بيعمل block scope وكل function ماسكه نفس i .

const handlers = {};

for (let i = 0; i < 3; i++) {
    handlers["fn" + i] = function () {
        return "index: " + i;
    };
}

console.log(handlers.fn0());
console.log(handlers.fn2());

// index: 0
// index: 2
//
// Reason:
// let creates a new block-scoped i for each loop iteration.
// Each function keeps the value of its own iteration.


//16. Convert this function to an arrow function
function welcome(name) {
return "Welcome, " + name + "!";
} 
//arrow function
const welcome = (name) =>`Welcome, ${name}!`;
console.log(welcome("jojo"));// Output: "Welcome, jojo!" 

//17
const fullInfo = (first, last, age) => 
` ${first} ${last} is ${age} years old`;
console.log(fullInfo("Ali", "Hassan", 25));
// Output: "Ali Hassan is 25 years old" 

//18
const multiply = (a, b) => a * b;  //implicit return
console.log(multiply(5, 3)); // Output: 15

//block body
const add = (a, b) => {
    console.log("First number:", a);
    console.log("Second number:", b);
    return a + b;
};
console.log(add(5, 4));

// First number: 5
// Second number: 4
// 9 لازم نكتب return عشان نرجع ال value

//19.Using object destructuring
const product = {
title: "Laptop",
price: 15000,
inStock: true,
brand: "Dell"
};
const { title, price, inStock} = product; // ده بدل اللى تحت 
console.log(title); // Output: "Laptop"
console.log(price); // Output: 15000
console.log(inStock); // Output: true

// const title = product.title;
// const price = product.price;
// const inStock = product.inStock;

//20.Using array destructuring
const skills = ["HTML", "CSS", "JS", "React"];
const [first, second] = skills;

console.log(first);
console.log(second);

// HTML
// CSS

//21
function greet(name = "Guest", message = "Hello") {
    return `${message}, ${name}!`;}

console.log(greet("jojo", "Hi"));
console.log(greet("tota"));
console.log(greet());

// Hi, jojo!
// Hello, tota!
// Hello, Guest!

//22.rest parameters
function sumAll(...numbers) {
    let sum = 0;

    for (const number of numbers) {
        sum += number;
    }

    return sum;
}
console.log(sumAll(1, 2, 3));
console.log(sumAll(10, 20, 30, 40));
// 6
// 100

//23. spread with array
const arr1 = [1, 2];
const arr2 = [3, 4, 5];

const mergedArray = [...arr1, ...arr2];
console.log(mergedArray); // Output: [1, 2, 3, 4, 5]

//copy and push
const originalArray = [10, 20, 30];
const copy = [...originalArray];
copy.push(40);
console.log(originalArray); // Output: [10, 20, 30]
console.log(copy); // Output: [10, 20, 30, 40]

//24. merge objects with spread
const user = { name: "Sara", age: 22 };
const contact = { email: "sara@nti.com", age: 23 };
const mergedUser = { ...user, ...contact };
console.log(mergedUser); 
// Output: { name: "Sara", age: 23, email: ""sara@nti.com"}
// Which age wins? 23
// When object properties have the same name,
// the LAST spread value overwrites the previous one.

//25.Pass array values as function arguments using spread:
const values = [2, 4, 6, 8];
function total(a, b, c, d) {
return a + b + c + d;
}
console.log(total(...values)); 
// Output: 20  The spread operator expands the 'values' array into individual arguments for the 'total' function, resulting in the sum of 2 + 4 + 6 + 8 = 20.

//26.Memory & Copying  Predict and explain
let person1 = { name: "Ali", child: { age: 5 } };
let person2 = person1;
person2.name = "Omar";
console.log(person1.name);
// Output: "Omar"
// Explain: person2 is a reference to the same object as person1. Therefore, modifying person2 also modifies person1. person2 = person1; بيشاور على نفس ال object 

//27.Create a shallow copy of this object using spread:
const original = {
name: "Mona",details: { city: "Cairo" }};
const copy = { ...original };
copy.name = "Sara";
copy.details.city = "Alex";

console.log(original);
console.log(copy);
// Output:
// original: { name: "Mona", details: { city: "Alex" } }
// copy: { name: "Sara", details: { city: "Alex" } }
// Explain: The spread operator creates a shallow copy of the original object. While the top-level properties are copied, nested objects (like 'details') are still referenced. Therefore, modifying 'copy.details.city' also affects 'original.details.city'.

//28.Deep Copy 
const original = { name: "Mona",
    details: {city: "Cairo"}
};
const deepCopy = structuredClone(original);
deepCopy.details.city = "Alex";
console.log(original);
console.log(deepCopy);

// original:{    name: "Mona",
//     details: {
//         city: "Cairo"}
// }
//
// deepCopy:{    name: "Mona",
//     details: {
//         city: "Alex"}
// }
// structuredClone creates a completely independent copy,
// including nested objects.

//29.localStorage بيخزن strings فقط
const userdata = {name: "Ahmed", age: 26, city: "Alex"};

// Save object
localStorage.setItem("userdata", JSON.stringify(userdata));

// Read it back
const savedData = localStorage.getItem("userdata");

console.log(typeof savedData);//output: string 
console.log(savedData);//output: {"name":"Ahmed","age":26,"city":"Alex"}

//30.
const APP_CONFIG = {name: "My App",version: "1.0.0",
    api: {
        baseUrl: "https://api.example.com",
        features: []},
    timeout: {
        request: 5000}
};
APP_CONFIG.api.features.push("dark-mode");

console.log(APP_CONFIG);

// Try to reassign APP_CONFIG
try {
    APP_CONFIG = {
        name: "New App"
    };
} catch (error) {
    console.log(error);
}

// Output:
// The feature is added successfully.
// Reassigning APP_CONFIG causes:
// TypeError: Assignment to constant variable.
// bec.
// const allows changing nested object properties,but does not allow reassigning the whole object.

//31
function createCard(title, price = 0, ...tags) {
    return {title,price,tags, label: `${title} - ${price} EGP`};
}

const card1 = createCard("Laptop", 15000, "Dell", "Electronics");
const card2 = createCard("Mouse");

console.log(card1);
console.log(card2);

// Output:
// {    title: "Laptop",  price: 15000,   tags: ["Dell", "Electronics"],   label: "Laptop - 15000 EGP" }
//
// {title: "Mouse",price: 0,tags: [],  label: "Mouse - 0 EGP"}

//32.using destructuring inside a loop
const students = [
    { name: "Omar", grade: 80 },
    { name: "Mona", grade: 90 },
    { name: "Ali", grade: 70 }
];

for (const { name, grade } of students) {
    console.log(`${name} scored ${grade}`);
}

// Output:
// Omar scored 80
// Mona scored 90
// Ali scored 70