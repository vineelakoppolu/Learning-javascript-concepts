let day = 3;

switch (day) {
    case 1:
        console.log("Monday");
        break;
    case 2:
        console.log("Tuesday");
        break;
    case 3:
        console.log("Wednesday");
        break;
    default:
        console.log("Invalid day");
}



// Line-by-Line Explanation

// switch (day)
// → JavaScript compares day with each case

// case 1:
// → checks if day === 1

// break
// → stops execution and exits the switch

// default
// → runs if no case matches

// Important:

// switch uses strict comparison (===)