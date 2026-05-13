// for Loop (Most Common)
// What Is a for Loop?

// Used when you know in advance how many times you want to loop.


for (let i = 1; i <= 5; i++) {
    console.log(i);
}



// while Loop
// What Is a while Loop?

// Used when:

// You don’t know in advance how many times the loop will run

// Loop depends on a condition

let count = 1;

while (count <= 5) {
    console.log(count);
    count++;
}



// do...while Loop
// What Is a do...while Loop?

// Ensures the loop runs at least once, even if the condition is false.

let num = 10;

do {
    console.log(num);
    num++;
} while (num < 5);
