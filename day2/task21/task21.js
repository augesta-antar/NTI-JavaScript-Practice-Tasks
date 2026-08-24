var total = 0;

for (var i = 1; i <= 5; i++) {

  var expense = Number(prompt("Enter expense " + i + ":"));

  total += expense;
}

var average = total / 5;

console.log("Total:", total);


console.log("Average:", average);