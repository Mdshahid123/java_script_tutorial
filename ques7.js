//what is function declaration in cpp
//in JavaScript, a function declaration is one of the ways to define a function. It uses the function keyword, followed by the name of the function, a list of parameters in parentheses, and a block of code enclosed in curly braces.

//Syntax
function functionName(parameters) {
  // code to execute
}

//Example:
// function greet(name) {
//   console.log("Hello, " + name + "!");
// }

// greet("Shahid"); // Output: Hello, Shahid!



// Characteristics of Function Declarations:

Hoisting:

//Function declarations are hoisted to the top of their scope.

//This means you can call the function before it is defined in the code.

sayHi(); // Works even though it's called before the definition becz it is hoisted and intialized with function defination

function sayHi() {
  console.log("Hi!");
}
//Named Functions:

//Must have a name (unlike anonymous function expressions).