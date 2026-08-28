// part A
// 1
var fullName = "Augesta Antar";

console.log(fullName.length);

// 2
var sentence = "I am learning JavaScript";

console.log(sentence.toUpperCase());
console.log(sentence.toLowerCase());

//3
var email = "student@nti.com";

console.log (email.includes("@"));

//4
var word = "JavaScript";

console.log(word[0]);
console.log(word[word.length - 1]);

//5
var text = "This is a bad day";

var newText = text.replace("bad", "good");

console.log(newText);

//6
var sentence2 = "I love coding";

var words = sentence2.split(" ");

var result = words.join("-");
console.log(result);

//7
var text2 = " nti egypt training ";
var result2 = text2.trim().toUpperCase().replace("EGYPT", "CAIRO");

console.log(result2);



