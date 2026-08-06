/*
let name = "Israel";
let age = 19;
const Is_student_active = true;
const Is_student_Inactive = false;

console.log(name);
console.log(age);
console.log(Is_student_active);
console.log(Is_student_Inactive);

//Checking typeof data for each variable

console.log(typeof(name));
console.log(typeof(age));
console.log(typeof(Is_student_active));
console.log(typeof(Is_student_Inactive));
*/

//Creating Array, Shopping List
/*
const shoppingList = ["Rice", "Beans", "Eggs", "Milk"];
console.log(shoppingList);
console.log(typeof(shoppingList));
*/

//Arithmetic Operations
/*
let num1 = 25;
let num2 = 10;
console.log(num1 + num2);
console.log(num1 - num2);
console.log(num1 * num2);
console.log(num1 / num2);
*/
// Remainder
/*
let x = 17;
let y = 5;
console.log(x % y);
*/

//Discount Calculation
/*
let price = 1500;
discount = 200;
let final_price = price - discount;
console.log(final_price);
*/
// Comparison Operators
/*
let a = 10;
let b = "10";
console.log(a == b);
console.log(a === b);
*/
// Why The Two Results Differ
/* 
The two Results differ because:
"console.log(a == b);" is called Loose Equality.
Meaning it converts values to the same datatype before comparing them.
10 is the dataype number while "10" is datatype string. loose equality converts 
the values to the same datatype before comparing them hence the result is True.

console.log(a === b); is called Strict Equality.
This means it does not perform any datatype conversion.
10 is the datatype number while "10" is datatype string.Strict Equality does not
converts the values to the same datatype before comparing them hence the result
is False.
*/
// Comparison Operators
/*
let score = 75;
console.log(score >= 50);
*/

/*
let hasTicket = true;
let hasID = false;
console.log(hasTicket || hasID);
*/
/*
let password = "1234";
let correctpassword = "1234";
console.log(password === correctpassword);
*/

let budget = 5000
let itemPrice = 1200
console.log(itemPrice <= budget && budget > 0);
