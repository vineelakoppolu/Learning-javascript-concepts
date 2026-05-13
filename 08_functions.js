// function functionName(parameters) {
//     // code
// }


function greet() {
    console.log("Hello, JavaScript");
}

greet();

// Function with parameters
function greetUser(name) {
    console.log("Hello", name);
}

greetUser("Srinivas");
greetUser("Alex");

// Function with return value
function add(a, b) {
    return a + b;
}

console.log(add(10, 20));


// Function without return value

function printMessage() {
    console.log("No return here");
}

let value = printMessage();
console.log(value);

//practice

function add(a, b) {

    return a * b;
}

let result = add(10, 20);
console.log(result);