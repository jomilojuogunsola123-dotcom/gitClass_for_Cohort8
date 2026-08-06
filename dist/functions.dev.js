"use strict";

// Declare
//function functionName(){
//code to Run
//}
//functions without Parameters

/*
function greetings (){
    console.log("HELLO WORLD")
}

greetings()
*/
//Functions with Parameters

/*
function welcome(name){
    console.log(`Welcome to Class MR/MRS/MISS ${name}`)
}

welcome("Esther")
*/

/*

function add (){
    let x = 4;
    let y = 6;
    return x + y;
}
console.log(add())

function addition(x, y){
    return x + y
}
console.log(addition(9, 10))
// Console.log is used if you are not returning a value in function but we use return if we want to return a value
*/

/*
function sum(a, b){
    return a + b
}
const firstSum = sum(4,5)
console.log(firstSum)
*/
//Void Functions are functions without return Values

/*
function HelloWorld(){
    console.log("Hello World");
}
HelloWorld();
*/
// Function that check if a user can afford comething based on their budget

/*
function checkAfford(budget, price){
    if (budget > price){
        return "You can Afford it";
    }
    else{
        return "You Cannot Afford it";
    }
    
}
const check = checkAfford(500, 1200)
console.log(check);
*/
// function to check affordability of different things by comparing the prices with a users budget and giving the balance

/*
function checkAfford(budget, [priceA, priceB, priceC]){
    const calc = priceA + priceB + priceC;
    const balance = budget - calc;
    if (budget > calc){
        return `Total: ${calc}\nYou Can Afford it\nBalance Left: ${balance}`; 

    }
    else{
        return "You Can't Afford it. So Avoid it ";
    }
    
}
const check = checkAfford(5000, [1000, 1500, 1250]);
console.log(check);
*/

/*
function grade(score){
    if (score >= 75 & score <= 100){
        return "Grade: A. Excelent";
    }
    else if(score >= 60 & score <=69){
        return "Grade: B. Nice Effort"
    }
    else if(score >= 50 & score <= 59){
        return "Grade: C. You can do Better";
    }
    else if(score >= 45 & score <= 49){
        return "Grade: D. Sit Tight less you fail";
    }
    else if(score >= 0 & score <= 44){
        return "Grade: F. Very Poor Effort"
    }
    else{
        return "Invalid Score";
    }
}
const getGrade = grade(101);
console.log(getGrade);
*/

/*
function agecheck(age){
    if(age <= 18){
        return "please get out.. You are Underaged"
    }
    else{
        return "Buy One Bottle"
    }

}
let EstherAge = agecheck(15)
console.log(EstherAge);
*/

/*
function luckynumber(number){
    if (number === 4){
        return "Congratulations. You have guessed the Right number"
    }
    else{
        return "Sorry. Youu Guessed the Wrong Number. TRy again later";

    }
     
}
let CorrectNumber = luckynumber(5)
console.log(CorrectNumber);
*/
//Scope

/*
let score = 75; //Global Scope

function gradingSystem(){
    
    if (score >= 50){
        return "Passed"
    }
    else{
        return "Failed"
    }
}

function deliveryfee(){
    let fee = 5000
    return fee
}
*/

/*
function grade(score){
    if (score >= 70 & score <= 100){
        return "Grade: A. Excellent";
    }
    else if(score >= 50 & score <=59){
        return "Grade: B. Nice Effort"
    }
    else if(score >= 0 & score <= 49){
        return "Grade: F. Very Poor Effort"
    }
    else{
        return "Invalid Score";
    }
}
const getGrade = grade(70);
console.log(getGrade);
*/
//Arrow Function

/*
const minus = (num) => {
    return num - 50
}
let result = minus(75)
*/
function accountCreation(username, password) {
  correctUsername = "Jomiloju";
  correctPassword = 12345678;

  if (username === correctUsername && password == correctPassword) {
    return "Welcome..... We've been Expecting You";
  } else {
    return "Invalid Username or Password. Try again later..";
  }
}

var accountCheck = accountCreation("Jomiloju", 12345678);
console.log(accountCheck);