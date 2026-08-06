"use strict";

//const array = [1, "Jomi", true, [1, 2, 3]] //Example of Array
// indexing in array

/*

let students = ["Sara", "Jomi", "Israel", "Aisha",]
console.log(students[0])
*/
// Changing Item in  array

/*
let students = ["Sara", "Jomi", "Israel", "Aisha",]
students[3] = "Effong";
console.log(students)
*/
//Adding elements to an  array
var students = ["Sara", "Jomi", "Israel", "Aisha"];
students.push("Ada"); //push adds item to the end of an array

console.log(students);
students.unshift("Roman"); //Unshift adds item to the beginning of an array

console.log(students); //Removing Elements

students.pop(); // removes the last item in the array

console.log(students);
students.shift(); // Removes the first item in the array

console.log(students); //includes, indexof

console.log(students.includes("Aisha")); //checks if the item exist in the array

console.log(students.indexOf("Jomi")); // checks the index position of the item in the array
//reverse, sort, splice, 

students.reverse();
console.log("This is Reversed:", students);
students.sort();
console.log("This is sorted:", students); //arranges rhe array in alphabetical number

console.log("This is sliced:", students.slice(1, 3)); //returns a new array with the slice number.it omits the last index number and give the element in the previous index

console.log("This is Spliced:", students.splice(1, 2, "mohh")); //remove the elements from the array. it also adds elements

console.log("This is the array:", students); //higher order array methods(callback function, performs the operation on each element in that array)
//map, filter, reduce, forEach, find, findIndex, some, every
//map(carryout a transformation on the array)

var numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
var doubledNumbers = numbers.map(function (num) {
  return num * 2;
});
console.log(doubledNumbers);
var marketList = ["Rice", "beans", "garri", "yam", "plantain"];
var addedPrefix = marketList.map(function (item) {
  return "i will buy: " + item;
});
console.log(addedPrefix); //filter method. rreturn elements that matches a conditio

var evenNumbers = numbers.filter(function (num) {
  return num % 2 === 0;
});
console.log(evenNumbers);
var complexion = ["dark", "fair", "medium", "dark", "fair"];
var darkComplexion = complexion.filter(function (item) {
  return item === "dark";
});
console.log(darkComplexion); // find method returns the first element that matches a condition in an array

var findFirstDark = complexion.find(function (item) {
  return item === "dark";
});
console.log(findFirstDark); // find index returns the index number of element being searched for

var findIndexofDark = complexion.findIndex(function (item) {
  return item === "dark";
});
console.log(findIndexofDark); //reduce looks into an array and compresses all the element in the array and returns it as a single value

var nums = [700, 300, 500, 1000, 2000];
var sum = nums.reduce(function (accumulator, currentValue) {
  return accumulator + currentValue;
}, 0);
console.log(sum);
var multiply = nums.reduce(function (accumulator, currentValue) {
  return accumulator * currentValue;
}, 1);
console.log(multiply); //accumulator is the running result(0 + currentvalue(700))