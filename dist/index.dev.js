"use strict";

/*
console.log("Hello World!!!");
console.log(name)
var name = "Aisha";

let age = 23;

const City = "LAGOS";
console.log(age);

*/

/*
let x = 10;
x = 50;
console.log(x);

var y = 20;
y = 30;
var y = "esther";
console.log(y)

const country = "India";

console.log(country)
*/
// Creating data Type

/*
let greetings = `Jomiloju
Israel`

let integer = 42;
let floatingpoint = 3.14
let add = integer + floatingpoint;
let minus = integer - floatingpoint;
let multiply = integer * floatingpoint;
let divide = integer / floatingpoint;
*/
//console.log(add, minus, multiply, divide);
//boolean

/*
const isjavascriptfun = true;
const iscodingadd = false;
console.log(isjavascriptfun);
console.log(iscodingadd);
*/
//undefined means no value attached to the variable

/*
let result;
console.log(result);
*/
//null

/*
let gender = null;
console.log(gender);
*/
// checking type of data

/*
let test = "5";
console.log(typeof(test))
*/
//arrays(list of values in the same variable)(it stores values in [])

/*
let fruits = ["Apple", "Mango", "Banana", 1, 2];
console.log(fruits)
*/
// Control Flow
//Types

/*
* Conditionals(if/else, Switch)
* Loops(for, while) 
* Functions
*/
//Conditional Example

/*
let age = 21;
if (age >= 18){
    console.log("You can Vote");
}
else{
    console.log("You can't Vote")
}
*/
// Loops(For, While, Do-While Loop)
//for loops
//for(start; Condition; increment)
;
/*
for(let i = 0; i<=10; i++){
    console.log("You have " + i + " Second(s)");
    console.log("TIME UP")
}
*/

/*
for(let i = 0; 1 < 10; i++){
    console.log(i)
}
*/

/*
let arrOfNames = ["james", "Jane", "Joe", "Jim", "Jess"];
for(let Names = 0; Names < arrOfNames.length; Names++){
    console.log("TECHCRUSH "+ arrOfNames[Names])
}
*/

/*
for(let x = 0; x <= 12; x++){
    console.log(x * 3);
}
*/

/*
let test = "hello";
console.log(typeof(test))
["Apple", "Orange"]; function addFruit() { fruits.push("Mango"); } addFruit(); console.log(fruits.length);
*/

/*
"use strict";

const ps = require("prompt-sync");
const prompt = ps();

let name = prompt("Enter Your name")
console.log(`hello ${name}`)
*/

/*
const ps = require("prompt-sync")
const prompt = ps()
function verify(name, age){
    if(age < 18){
        return `Welcome ${name},but you are not Eligible to vote`
    }
    else{
        return `Welcome ${name}\nCongratulations. You are Eligible to Vote\nThe next step is to get your PVC`
    }    
}
let name;
let age;
name = prompt("What is your Name? ")
age = prompt("How old are you? ")
const verifier = verify(name, age);
console.log(verifier);

*/

/*
const ps = require("prompt-sync")
const prompt = ps()
function loginSystem(username,password){
    let correctUsername = "Aisha";
    let correctpassword = 20072005;
    let attempt = 0;

    while(attempt < 3){
        username = prompt("Enter Username: ")
        password = prompt("Enter Password: ")
        if (username === correctUsername && password === correctpassword){
            return`Hello ${name}, Welcome once again`
        }
        else if(username != correctUsername){
            return "Username not found"
        }
        else if(password != correctpassword){
            return "Incorrect Password"
        }
        attempt = attempt + 1;
        console.log("Attempt " + attempt +" of 3")
    }
    console.log("Access Denied.... Try Again")
}
let login = loginSystem()
console.log(login)
*/

var ps = require("prompt-sync");

var prompt = ps();
var Dept, score1, score2, score3, score4, totalScore, percentage;

function classDistribution(Dept, score1, score2, score3, score4, totalScore, percentage) {
  if (Dept == 1) {
    score1 = Number(prompt("Enter Maths Score "));
    score2 = Number(prompt("Enter English Score "));
    score3 = Number(prompt("Enter Physics Score "));
    score4 = Number(prompt("Enter Chemistry Score "));
    totalScore = score1 + score2 + score3 + score4;
    percentage = totalScore * 100 / 400;

    if (percentage >= 80) {
      return "Your Total Score sums up to ".concat(totalScore, "\nyou scored ").concat(percentage, "%\nHence, You had a First Class");
    } else if (percentage >= 60 && percentage < 80) {
      return "Your Total Score sums up to ".concat(totalScore, "\nyou scored ").concat(percentage, "%\nHence, You had a Second Class");
    } else if (percentage >= 51 && percentage < 60) {
      return "Your Total Score sums up to ".concat(totalScore, "\nyou scored ").concat(percentage, "%\nHence, You had a Third Class");
    } else {
      return "Your Total Score sums up to ".concat(totalScore, "\nyou scored ").concat(percentage, "%\nSorry, You have Failed. Try Again NEXT YEAR");
    }
  } else if (Dept == 2) {
    score1 = Number(prompt("Enter Maths Score "));
    score2 = Number(prompt("Enter English Score "));
    score3 = Number(prompt("Enter Accounting Score "));
    score4 = Number(prompt("Enter Marketing Score "));
    totalScore = score1 + score2 + score3 + score4;
    percentage = totalScore * 100 / 400;

    if (percentage >= 80) {
      return "Your Total Score sums up to ".concat(totalScore, "\nyou scored ").concat(percentage, "%\nHence, You had a First Class");
    } else if (percentage >= 60 && percentage < 80) {
      return "Your Total Score sums up to ".concat(totalScore, "\nyou scored ").concat(percentage, "%\nHence, You had a Second Class");
    } else if (percentage >= 51 && percentage < 60) {
      return "Your Total Score sums up to ".concat(totalScore, "\nyou scored ").concat(percentage, "%\nHence, You had a Third Class");
    } else {
      return "Your Total Score sums up to ".concat(totalScore, "\nyou scored ").concat(percentage, "%\nSorry, You have Failed. Try Again NEXT YEAR");
    }
  } else if (Dept == 3) {
    score1 = Number(prompt("Enter Maths Score "));
    score2 = Number(prompt("Enter English Score "));
    score3 = Number(prompt("Enter Literature-in-English Score "));
    score4 = Number(prompt("Enter CRK Score "));
    totalScore = score1 + score2 + score3 + score4;
    percentage = totalScore * 100 / 400;

    if (percentage >= 80) {
      return "Your Total Score sums up to ".concat(totalScore, "\nyou scored ").concat(percentage, "%\nHence, You had a First Class");
    } else if (percentage >= 60 && percentage < 80) {
      return "Your Total Score sums up to ".concat(totalScore, "\nyou scored ").concat(percentage, "%\nHence, You had a Second Class");
    } else if (percentage >= 51 && percentage < 60) {
      return "Your Total Score sums up to ".concat(totalScore, "\nyou scored ").concat(percentage, "%\nHence, You had a Third Class");
    } else {
      return "Your Total Score sums up to ".concat(totalScore, "\nyou scored ").concat(percentage, "%\nSorry, You have Failed. Try Again NEXT YEAR");
    }
  } else {
    return "Invalid Number or You replied with text. Try again Later";
  }
}

console.log("Welcome to Class Distributor");
console.log("What is Your Department?");
console.log("1. Science");
console.log("2. Commercial");
console.log("3. Arts");
Dept = prompt("KINDLY ANSWER WITH NUMBERS 1, 2, OR 3 ");
var classDistributor = classDistribution(Dept, score1, score2, score3, score4, totalScore, percentage);
console.log(classDistributor);