// Exercise 1

const maxOfTwoNumbers = (x, y) => {
    if (x >= y) {
        return x;
     }   else {
        return y;
     }
    }

console.log('Exercise 1 Result:', maxOfTwoNumbers(3, 2));

// Exercise 2

const isAdult = (num) => {
    if (num >= 21) {
    return "Adult"; 
 }   else {
    return "Minor";
 }
}
console.log('Exercise 2 Result', isAdult(21));

//Exercise 3

const isCharAVowel = (char) => {
    if (char === "a" || char === "e" || char === "i" || char === "o" || char === "u") {
        return "True";
    } else {
        return "False";
    }
}

console.log('Exercise 3 Result:', isCharAVowel("a"))

// Exercise 4

const generateEmail = (name, domain) => {
    return `${name}@${domain}.com`;
    
}
console.log('Exercise 4 Result:', generateEmail("john", "deer"));

// Exercise 5

const greetUser = (name, timeOfDay) => {
    return `Good ${timeOfDay}, ${name}!`;

}
console.log('Exercise 5 Result:', greetUser("Guy with 5 cats", "Morning"));

// Exercise 6

const maxOfThree = (x, y, z) => {
    if (x >= y && x >= z) {
        return x;
    } else if (y >= x && y >= z) {
        return y;
    } else {
        return z;
    }
}
console.log('Exercise 6 Result:', maxOfThree(99, 77, 27));

// Exercise 7

const calculateTip = (amount, tipPercentage) => {
    return amount * (tipPercentage / 100);
}
console.log('Exercise 7 Result:', calculateTip(50, 20));

// Exercise 8

const convertTemperature = (temp, unit) => {
    if (unit === "C") {
        return (temp * 9/5) + 32 + "Fahrenheit";
    } else if (unit === "F") {
        return (temp - 32) * 5/9 + "Celsius";
    }
}
console.log('Exercise 8 Result:', convertTemperature(46, "F"));

// Exercise 9

const basicCalculator = (num1, num2, operator) => {
    if (operator === "+") {
        return num1 + num2;
    } else if (operator === "-") {
        return num1 - num2;
    } else if (operator === "*") {
        return num1 * num2;
    } else if (operator === "/") {
        return num1 / num2;
    }
}
console.log('Exercise 9 Result:', basicCalculator(1, 2, "*"));