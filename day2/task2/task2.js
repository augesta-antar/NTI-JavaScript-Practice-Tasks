console.log("Available Seats for Online Booking:");
 

// for(let seat = 2; seat <= 20; seat += 2) {
//     console.log("Seat " + seat + " - Available");
// } short sol. 


for(let seat = 1; seat <= 20; seat++) {
    if(seat % 2 === 0) {
        console.log("Seat " + seat + " - Available");
    }
}