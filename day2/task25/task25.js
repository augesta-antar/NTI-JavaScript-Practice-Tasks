var n = Number(prompt("Enter number of digits:"));

if (n < 0) {

    alert("Error: Positive number only");

} else {

    var factorial = 1;

    for(var i = 1; i <= n; i++) factorial *= i;
    
    alert(n + "! = " + factorial);
    
    console.log(n + "! = " + factorial);
}