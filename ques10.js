//what is first class function

//in JavaScript, functions are first-class citizens (or first-class functions). This means:

//Functions are treated like any other value.

//we can:

//Assign a function to a variable

//Pass a function as an argument

//Return a function from another function

//Store functions in data structures like arrays or objects

//Examples:
//1. Assigning a function to a variable

const greet = function(name) {
  return "Hello, " + name;
};

//2. Passing a function as an argument
function sayHello(callback) {
  console.log(callback("Shahid"));
}

sayHello(greet); // Output: Hello, Shahid

//3. Returning a function

function multiplyBy(x) {
  return function(y) {
    return x * y;
  };
}

const double = multiplyBy(2);
console.log(double(5)); // Output: 10
//4. Storing in a data structure

const actions = {
  greet: greet,
  double: double
};

console.log(actions.greet("Shahid")); // Hello, Shahid
// Summary:
//A first-class function is a function that:

//Can be assigned to a variable

//Can be passed as an argument

//Can be returned from another function