var a = 40;
var b = 50;
var c = "60"; 
var d = 30;
var e = 30;

var total = a + b + Number(c) + d + e; 

console.log("Total: " + total); // 210


if (total === 210) {

    for(let i = 1; i <= 20; i++) {

        console.log(i);
    }
    
} else {

    console.log("Too big to print line by line");
}