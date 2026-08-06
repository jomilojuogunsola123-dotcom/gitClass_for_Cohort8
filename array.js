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
let students = ["Sara", "Jomi", "Israel", "Aisha",]
students.push("Ada")//push adds item to the end of an array
console.log(students)

students.unshift("Roman") //Unshift adds item to the beginning of an array
console.log(students)

//Removing Elements

students.pop() // removes the last item in the array
console.log(students)

students.shift() // Removes the first item in the array
console.log(students)

//includes, indexof

console.log(students.includes("Aisha")) //checks if the item exist in the array
console.log(students.indexOf("Jomi")) // checks the index position of the item in the array

//reverse, sort, splice, 
students.reverse()
console.log("This is Reversed:", students)
students.sort()
console.log("This is sorted:", students)//arranges rhe array in alphabetical number

console.log("This is sliced:", students.slice(1,3))//returns a new array with the slice number.it omits the last index number and give the element in the previous index
console.log("This is Spliced:", students.splice(1, 2, "mohh"))//remove the elements from the array. it also adds elements
console.log("This is the array:", students)

//higher order array methods(callback function, performs the operation on each element in that array)
//map, filter, reduce, forEach, find, findIndex, some, every

//map(carryout a transformation on the array)
const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

const doubledNumbers = numbers.map((num) => num * 2)
console.log(doubledNumbers)

const marketList = ["Rice", "beans", "garri", "yam", "plantain"]
const addedPrefix = marketList.map((item) => "i will buy: " + item) 
console.log(addedPrefix)

//filter method. rreturn elements that matches a conditio
const evenNumbers = numbers.filter((num) => num % 2 === 0)
console.log(evenNumbers)

const complexion = ["dark", "fair", "medium", "dark", "fair"]
const darkComplexion = complexion.filter((item) => item === "dark")
console.log(darkComplexion)
// find method returns the first element that matches a condition in an array

const findFirstDark = complexion.find((item) => item === "dark")
console.log(findFirstDark)

// find index returns the index number of element being searched for
const findIndexofDark = complexion.findIndex((item) => item === "dark")
console.log(findIndexofDark)

//reduce looks into an array and compresses all the element in the array and returns it as a single value
const nums = [700, 300, 500, 1000, 2000]
const sum = nums.reduce((accumulator, currentValue) => accumulator + currentValue, 0)
console.log(sum)
const multiply = nums.reduce((accumulator, currentValue) => accumulator * currentValue, 1)
console.log(multiply)
//accumulator is the running result(0 + currentvalue(700))