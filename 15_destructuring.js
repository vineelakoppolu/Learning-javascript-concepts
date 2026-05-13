// 2. What Is Destructuring?

// Destructuring is a syntax that allows you to extract values from arrays or objects and store them in variables easily.

// In simple words:

// Destructuring lets you unpack values from arrays or objects in a clean way.


let colors = ["Red", "Green", "Blue"];
console.log(colors);

let [first, second, third] = colors;

console.log(first);
console.log(second);
console.log(third);

// 7. Skipping Values in Array Destructuring

let numbers = [10, 20, 30, 40];

let [a, , c] = numbers;

console.log(a);
console.log(c);

// Explanation

// Skips index 1

// Extracts index 0 and 2



// 8. Object Destructuring
// What It Does

// Extracts values from an object based on property names (keys).

let user = {
    name: "Srinivas",
    age: 25,
    city: "Hyderabad"
};

console.log(user.name);
console.log(user.age);
console.log(user.city);

let { name, age } = user;

console.log(name);
console.log(age);

// 11. Renaming Variables During Destructuring

let { name: userName, city: userCity } = user;

console.log(userName);
console.log(userCity);


// 12. Default Values in Destructuring

let { country = "India" } = user;

console.log(country);

// Explanation

// If property doesn’t exist

// Default value is used

// ***************13. Destructuring in Function Parameters (Very Important)*********************
function printUser({ name, age }) {
    console.log(name, age);
}

printUser(user);
// Why This Is Important

// Extremely common in React

// Makes function signatures clean


// Practice Task (Do This)

let array = [10, 20, 30];

let [a1, b1, c1] = array;
console.log(a1, b1, c1);

let object = {a:10,b:20,c:30};
let {a:a2,b:b2} = object;
console.log(a2,b2);

let {a:userName1,b:userAge1} = object;
console.log(userName1,userAge1);
    