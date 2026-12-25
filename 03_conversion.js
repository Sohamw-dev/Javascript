
//Phase 1: JavaScript Type Conversion
//1. What is type conversion?
//Type conversion means changing a value from one data type to another.

//For example:
//- String → Number
//- Number → String
//- Number → Boolean
//- Boolean → Number
//There are two common concepts:
//- Explicit conversion: You manually convert a value using Number(), String(), Boolean().
//- Implicit conversion (type coercion): JavaScript automatically converts values during operations.


//2. String to Number conversion

let score = "33abc";

console.log(score);
console.log(typeof score);
let numberValue = Number(score);
console.log(numberValue);
console.log(typeof numberValue);

// example

let salary ="76635673";
console.log(typeof salary);

let salaryValues =Number(salary);
console.log(salaryValues);
console.log(typeof salaryValues);


//3. Number to Boolean conversion

let isLoggedIn = 1;
console.log(typeof isLoggedIn);
let booleanIsLoggedIn = Boolean(isLoggedIn);
console.log(booleanIsLoggedIn);

//Example
let value = Number("33abc");
console.log(Number.isNaN(value));

//Example
let salaryValue = 1000;
let newValues = Boolean(salaryValues);
console.log(newValues);
console.log(typeof newValues);

//4.4. Number to String conversion

let someNumber = 33;
let stringNumber = String(someNumber);
console.log(stringNumber);
console.log(typeof stringNumber);

let valueGiven = 100;
let givenGets = String(valueGiven);
console.log(givenGets)
console.log(typeof giveGets)

//Phase 2: JavaScript Operations
//Now let's understand your second section.

//1. Basic mathematical operations
//Your code:

let valueof = 33;
let negValue = -value;
console.log(negValue);


let a = 10;
let b = 3;

console.log(a + b);
console.log(a - b);
console.log(a * b);
console.log(a / b);
console.log(a % b);
console.log(a ** b);

//2. String concatenation
//String concatenation means joining two or more strings.

let str1 = "hello";
let str2 = " hitesh";

let str3 = str1 + str2;

console.log(str3);

//Example
let firstName = "Soham";
let lastName = "Wagh";

let fullName = firstName + " " + lastName;

console.log(fullName);


//3. Important: String and Number addition
console.log("1" + 2);
//Because one value is a string, JavaScript performs string concatenation.


//Example 2
console.log(2 + "1");

//Example 3

console.log("1" + 2 + 2);

//Example 4
console.log(1 + 2 + "2");

//4. Operator precedence
console.log((3 + 2) * (3 % 4));

//Example 1
console.log(10 + 5 * 2);

//Example 2
console.log((10 + 5) * 2);


//5. Unary plus operator (+)
//Your code:
console.log(+true);
console.log(true + 1);
console.log(true + "");

//Phase 3: Assignment operators

let num1, num2, num3;

num = num1 = num2 = num3 = 2 + 2;

console.log(num);

//More Examples=
let marks = 60;
marks *- 20;
console.log(marks); 


//Phase 4: Increment and Decrement

let gameCounter = 22;
gameCounter++;
console.log(gameCounter);

//Example
let scoreTE = 10;
scoreTE++;
console.log(scoreTE);
scoreTE--;
console.log(scoreTE);


//Phase 5: Additional concepts you should learn

//1. Comparison operators
console.log(10 > 5);
console.log(10 < 5);
console.log(10 == "10");
console.log(10 === "10");

//2. Logical operators

//| Operator | Meaning |
//|--- ---|
//| && - AND |
//| || - OR |
//| ! - NOT |

let age = 20;
let hasID = true;
console.log(age >= 18 && hasID);


//Values
let x = 5;
console.log(x++); // increases 


let x = 5;
console.log(++x); // Decreases
