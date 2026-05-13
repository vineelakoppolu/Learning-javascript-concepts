let user = {
    name: "Srinivas",
    age: 25,
    isAdmin: false
};

console.log(user);

// dot notation
console.log(user.name);
console.log(user.age);
console.log(user.isAdmin);

// bracket notation
// When to Use Bracket Notation?

// Property name stored in a variable

// Property has spaces or special characters
console.log(user["isAdmin"]);

let key = "name";
console.log(user[key]);

// 8. Modifying Object Properties
user.age = 26;
console.log(user);

user.isAdmin = true;
console.log(user);

user["name"] = "Kalyan";
console.log(user);

// 9. Deleting a Property
delete user.isAdmin;
console.log(user);


//exmaple

let car={brand:"toyata",model:"fortuner",year:2020};
console.log(car.brand,car.model,car.year);

car.brand="ford";
console.log(car.brand,car.model,car.year);

delete car.year;
console.log(car.brand,car.model,car.year);