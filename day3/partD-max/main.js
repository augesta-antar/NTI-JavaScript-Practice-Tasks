//21
var word = "HELLO";

for (let i = 0; i < word.length; i++) {
     console.log(word[i]);
     }

//22
var numbers = [10, 20, 30, 40];

var sum = 0;

for (var i = 0; i< numbers.length; i++){
    sum = sum + numbers[i];

}
console.log(sum);

//23
var sentence = "JavaScript is amazing and awesome";

var count =0;

for(var i = 0; i<sentence.length; i++ ){

if (sentence[i] === "a" || sentence[i] === "A") {
    count++;
}
}
console.log(count);

//24
var grades =  [70 ,85 ,92 ,60 ,77, 88];

for (var i = 0; i < grades.length; i++){
     
    if (grades[i] % 2 === 0){
        console.log(grades[i]);
    }
}

//25
for (var i = 1; i <= 4; i++) {

     let stars = "";

      for (var j = 1; j <= i; j++) {
         stars += "*";
         }

          console.log(stars);
         }

//26
var students = ["ahmed", "sara", "hassan", "omar", "laila"];
var count = 0;

for (var i = 0; i < students.length; i++) {

    var name = students[i].toUpperCase();
    
     if (name.startsWith("A") || name.startsWith("S")) {
        console.log(name);
        count++; } 
    } 
    console.log("Number of matching names:", count);

