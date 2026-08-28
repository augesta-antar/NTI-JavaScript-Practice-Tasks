//14
for (var i = 1; i <= 20; i++) {
    console.log(i);
    }

//15
for (var i = 1; i <= 20; i++) {
    if (i % 2 !== 0) {
        console.log(i);
    }
}

//16
var i = 10;

while(i >= 1) {
    console.log(i);
    i--;
}

//17
var names = ["Sara", "Omar", "Mona", "Youssef"];

for (var name of names) {
    console.log(name);
}

//18
for (var i = 1; i <= 10; i++) {
    if (i === 7){
        break;
        }
        console.log(i);
        }

//19

for (var i = 1; i <= 3; i++) {
    for (var j = 1; j <= 10; j++) {
         console.log(i + " x " + j + " = " + (i * j)); 
        }
    }

//20
for (var i = 1; i <= 30; i++) {
    if (i === 25) {
        break; }

        if (i % 3 === 0) {
            continue;
        }
            console.log(i);
        }
