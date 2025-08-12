//In JavaScript, a function expression is a way to define a function and assign it to a variable. Unlike function declarations, function expressions are not hoisted, so they cannot be used before they are defined.

//Syntax:

// const functionName = function(parameters) {
//   // code to execute
// };

//You can also use let or var instead of const, but const is preferred if you don't plan to reassign the function.

//example:
greet1("shahid")//ReferenceError: Cannot access 'greet1' before initialization

//hoisted but unitialized that is tdz
const greet1 = function(name) {
  console.log("Hello, " + name + "!");
};

 greet1("shahid")// Output: Hello, Shahid!

 //Characteristics of Function Expressions:

// Not Hoisted:
//You cannot call the function before it's defined.

//javascript
//greet(); // ❌ Error: Cannot access 'greet' before initialization

// const greet = function() {
//   console.log("Hi!");
// };
//Can Be Anonymous:

//The function doesn’t need a name.
// const square = function(n) {
//   return n * n;
// };


//Can Be Assigned to Variables, Passed as Arguments, or Returned from Other Functions:

// function process(fn) {
//   return fn(5);
// }

// const double = function(x) {
//   return x * 2;
// };

// console.log(process(double)); // 10
