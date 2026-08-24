
var size = Number( prompt("Enter file size:"));

if (size > 0) {

    for(var i = 1; i <= size; i++) {

        console.log(i + "/" + size);
    }
} else {

    console.log("Invalid file size");
}