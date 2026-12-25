
//Practice 

//1. What are data types?
//Data types tell JavaScript what kind of data a variable contains.

//For example:

//let name = "Soham";
//let age = 20;
//let isStudent = true;

//Here:
//- "Soham" is text.
//- 20 is a number.
//- true is a Boolean value.
//These are three different data types.

//2. Types of data in JavaScript
//JavaScript has two main categories of data types.

//JavaScript Data Types
//1. Primitive Data Types
//- String
//- Number
//- Boolean
//- Undefined
//- Null
//- Symbol

//2. Non-Primitive Data Types
//- Object
//- Array
//- Function

//3. Primitive data types
//A. String
//A String is used to store text.

let top ="soham";
let city = "punne";
let collegeName = "Amrutvahini college of engineering";
console.log (top,city,collegeName);
console.log(typeof top,typeof city ,typeof collegeName);
//Remember: Strings are written inside quotation marks ("", '' or backticks).

//B. Number
//Number is used to store numerical values.

let ofAge = 20;
let ofMarks = 28;
let ofSalary = 2100;
console.log(ofAge);
console.log(ofMarks);
console.log(ofSalary);
console.log(typeof ofAge,typeof ofMarks,typeof ofSalary);

//C-Boolean
//Boolean has only two possible values:
//- true
//- false

let isStudent = true;
let isMale = false;
let isFemale = true;
console.log(isStudent);
console.log(isMale);
console.log(isFemale);

//D. Undefined
//Undefined means a variable has been declared but has not been assigned a value.

//Example:
//let city;
//console.log(city);

//E-Null
// Null represents an intentional absence of a value.

let selectedProduct = null;
console.log(selectedProduct);


//F- F. BigInt
//BigInt is used for very large integers beyond JavaScript's safe integer range.

let valueTable =7384364763746734678364873648n;
console.log(valueTable);

//G. Symbol
//Symbol creates a unique value, often used as a unique object property key.

let id = Symbol(55);
console.log(id);

//Non-primitive data types
//A. Object
//An object stores related information in key-value pairs.

//Example:
let student ={
    name : "soham",
    age : 21,
    mailId : "sohamwagh88@gmail.com"
};
console.log(student);

//B. Array
//An array stores multiple values in one variable.

//Example:

let studentList =["soham","aatish","piyush","aaditya","nikhil","krishna"];
console.log(studentList);


//C. Function
//A function is a reusable block of code that performs a task.
//Example

function greet() {
    console.log("Hello Soham");
}

greet();



//Chai code lectures 
//"use Strick"; //treat all js code as never version 

// alert ( 3 + 3 ) // we are using node js not browser 
let name = "hitesh"
let age = 18
let state = null // if the temperature from the sever is not come so it shows the zero as the null
let isLoggedIn = false
//let state; //not defined 

//number=> 2 to pwer 53(range)
//bigint
//string=>""
//boolean=> true/false 
//null=>stand alone value
//symbol-most of the implement in react =>unique 
//object 

//console.log(typeof"hitesh")
