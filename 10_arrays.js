// Arrays are a way to store multiple values in a single variable.

let numbers = [10, 20, 30, 40];
console.log(numbers);


// length is a property of the array
let items = ["Pen", "Pencil", "Eraser"];

console.log(items.length);

let kalyan = ["kalyan1", "kalyan2", "kalyan3", "kalyan4", "kalyan5"];
console.log(kalyan);

for(let i = 0; i < kalyan.length; i++) {
    console.log(kalyan[i]);
}

 kalyan[3] = "kalyan6";
console.log(kalyan);

console.log( kalyan.length);
console.log(kalyan.indexOf("kalyan16"));