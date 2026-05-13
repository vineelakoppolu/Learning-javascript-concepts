let numbers = [10, 20, 30, 40, 50];

let result = numbers.slice(1, 4);

console.log(result);
console.log(numbers);


// ✔ Original array unchanged
// ✔ New array created


// What splice() Does

// Removes or inserts elements
// Modifies the original array

let fruits = ["Apple", "Banana", "Mango", "Orange"];

let removed = fruits.splice(1, 2);

console.log(removed);
console.log(fruits);

