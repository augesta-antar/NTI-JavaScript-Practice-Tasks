var correctPin = "1234";
var attempts = 0;
var pin;

while (attempts < 3) {

  pin = prompt("Enter PIN:");

  if (pin === correctPin) {

    console.log("Login successful");

    break;
  }

  attempts++;
}

if (attempts === 3 && pin !== correctPin) {
    
  console.log("Login failed");
}