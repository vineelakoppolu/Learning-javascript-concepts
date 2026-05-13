let age = 25;
let hasLicense = true;

console.log(age > 18 && hasLicense);


let isAdmin = false;
let isEditor = true;

console.log(isAdmin || isEditor);


let isLoggedIn = false;

console.log(!isLoggedIn);


//Conditional Statements (if, else)

let temperature = 30;

if (temperature > 25) {
    console.log("It is hot");
}


let marks = 40;

if (marks >= 50) {
    console.log("Pass");
} else {
    console.log("Fail");
}


let score = 75;

if (score >= 90) {
    console.log("Grade A");
} else if (score >= 60) {
    console.log("Grade B");
} else {
    console.log("Grade C");
}
