// What Is a Function Expression?

// A function expression is a function stored inside a variable.

// In simple terms:

// Functions can be treated like values in JavaScript.

// This is a core difference from Java and C.


const greet = function () {
    console.log("Hello from function expression");
};

greet();


// Arrow Functions (Modern JavaScript)
// What Is an Arrow Function?

// A shorter syntax for writing functions.

// Introduced in ES6.

// Arrow function expression
const add = (a, b) => {
    return a + b;
};


//Short Arrow Function (Single Expression)

// const add = (a, b) => a + b;
// No {} needed

// return is implicit

const square = (num) => num * num;

console.log(square(5));


