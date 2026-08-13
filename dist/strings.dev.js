"use strict";

var herName = "Aisha";
console.log(herName.toLowerCase());
console.log(herName.toUpperCase());

function lowerme(value) {
  return value.toLowerCase();
}

console.log(lowerme(herName));
var trimExample = "  Hello World!!  ";
console.log(trimExample.trim());
console.log(trimExample.trimStart());
console.log(trimExample.trimEnd());
var filename = "I_LOVE_AISHA";
console.log(filename.startsWith("I")); // Returns true

console.log(filename.startsWith("LOVE")); // Returns false

console.log(filename.endsWith("AISHA")); // Returns true

console.log(filename.endsWith("Jomi")); // Returns false