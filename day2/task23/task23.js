var hasAccount = true;
var isVerified = false;

        console.log(hasAccount && isVerified); // false

        console.log(hasAccount || isVerified); // true

        console.log(!isVerified); // true

        if (hasAccount && isVerified) {

    console.log("Welcome back");

} else if (hasAccount && !isVerified) {

    console.log("Please verify your account");

} else {

    console.log("Please sign up");
}
