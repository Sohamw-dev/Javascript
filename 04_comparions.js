
//What are Comparison Operators?
//Comparison operators are used to compare two values.

//They return a Boolean result:
//- true – condition is correct.
//- false – condition is incorrect.


console.log(10 > 5);  // true
console.log(5 > 10);  // false


//types of comparsions 

//>	Greater than	10 > 5	true
//<	Less than	5 < 10	true
//>=	Greater than or equal	10 >= 10	true
//<=	Less than or equal	5 <= 10	true
//==	Equal	5 == 5	true
//!=	Not equal	5 != 3	true
//===	Strict equality	5 === 5	true
//!==	Strict inequality	"5 !== ""5"""	true


console.log(2 > 1);   // true
console.log(3 < 1);   // false
console.log(3 >= 1);  // true
console.log(4 <= 1);  // false

console.log(2 == 1); // false
console.log(2 != 1); // true


//4. Difference between == and ===
//This is one of the most important concepts in JavaScript.

//Loose Equality (==)

//Checks values after performing type conversion when necessary.

console.log("2" == 2);  // true
console.log("5" == 5);  // true
console.log(10 == 10);  // true
//== are the only value comparisons with conversions 
//=== are the value comparisons conversions and data types 


//5. Comparing Different Data Types
//JavaScript sometimes converts strings into numbers during relational comparisons.

console.log("2" > 1);   // true
console.log("02" > 1);  // true
console.log("10" > 5);  // true
//6. Comparison with null
console.log(null > 0);   // false
console.log(null == 0);  // false
console.log(null >= 0);  // true


//Why does this happen?
//- null > 0 converts null to 0.
//- null >= 0 also converts null to 0.
//- null == 0 is false because loose equality does not convert null into 0.
//Important: Avoid writing confusing comparisons involving null.

//7. Comparison with undefined
console.log(undefined > 0);  // false
console.log(undefined < 0);  // false
console.log(undefined == 0); // false


//When undefined is used in relational comparisons, its numeric conversion produces NaN.
//Comparisons involving NaN return false.


//8. Strict Comparison Example
console.log("2" === "2");  // true
console.log("2" === 2);    // false

console.log(10 !== "10");  // true
console.log(10 !== 10);    // false