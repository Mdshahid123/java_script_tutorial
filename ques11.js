
//What is an IIFE?
//IIFE stands for Immediately Invoked Function Expression.

//It’s a function that runs immediately after it is defined.

//Syntax:
(function() {
  // Code inside this runs immediately
  console.log("IIFE executed");
})();


//or using arrow function:

(() => {
  console.log("IIFE with arrow function");
})();


//Why use IIFE?
//Avoid polluting the global scope

(function() {
  let x = 10;
  console.log(x); // 10
})();

console.log(x); // ❌ Error: x is not defined


//Create private variables

//variables inside the IIFE aren’t accessible outside it.

//Summar:
// Term	       Meaning
// IIFE	      Immediately Invoked Function Expression
// Purpose	  Execute function immediately & create a private scope
// Syntax	 (function(){...})() or (() => {...})()