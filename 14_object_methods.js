let user = {
    name: "Srinivas",
    age: 25,
    greet: function () {
        console.log("Hello, my name is Srinivas");
    }
};

user.greet();


// 7. The this Keyword (Very Important)
// What Is this?

// this refers to the object that is currently calling the method.

let user1 = {
    name: "Srinivas",
    age: 25,
    greet: function () {
        console.log("Hello, my name is " + this.name);
    }
};

user1.greet();


// 11. Why We Use this (Important Concept)

// ❌ Bad approach (hardcoded):

// console.log("Hello, my name is Srinivas");


// ✅ Good approach (dynamic):

// console.log("Hello, my name is " + this.name);


// Now the method works for any object, not just one.

//practise
let person = {
    name: "Srinivas",
    age: 25,
    introduce: function () {
        console.log("Hello, my name is " + this.name + " and my age is " + this.age);
    }};
    console.log(person.name);
    console.log(person.age);
    person.introduce();