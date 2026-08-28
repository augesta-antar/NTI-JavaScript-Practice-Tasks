//25
var students= [
     { name: "Omar", grade: 80 },
    { name: "Mona", grade: 90 },
    { name: "Ali", grade: 70 }
];

students.forEach(function(student) {

    console.log(student.name, student.grade);
});

//26
var goodStudents = students.filter(function(student) {
    return student.grade >= 80;
});

var studentNames = goodStudents.map(function(student) {
    return student.name;
});

console.log(studentNames);

//27
var products = [
    { name: "Pen", price: 10 },
    { name: "Book", price: 50 },
    { name: "Bag", price: 25 }
];

var totalPrice = products.reduce(function(total, product) {
    return total + product.price;
}, 0);

console.log(totalPrice);


//28
var skills = ["js", "html", "css", "js", "react", "js"];


var count = skills.reduce(function(count, skill) {

    if (skill === "js") {
        count++;
    }

    return count;

}, 0);

console.log(count);

//29
var classroom = {
    teacher: "Mr. Ahmed",

    students: ["Sara", "Omar", "Mona", "Ali"]
};

console.log(classroom.teacher);

console.log(classroom.students.length);

console.log(classroom.students[classroom.students.length - 1]);


//30
var products2 = [
    { id: 1, title: "Pen", price: 10 },
    { id: 2, title: "Book", price: 50 },
    { id: 3, title: "Bag", price: 25 }
];

var titles = products2.map(function(product) {
    return product.title.toUpperCase();
});

console.log(titles);


var cheapProducts = products2.filter(function(product) {

    return product.price < 30;
});

console.log(cheapProducts);


var total = products2.reduce(function(sum, product) {

    return sum + product.price;
}, 0);

console.log(total);