//If the parent scope (like a variable x) is removed (released), then how does the function still access it from [[Scopes]]?"

//✅ Short Answer:
//It never gets released if the function still needs it!

//JavaScript does not delete the parent scope if a function might still use it later.

//🔍 Behind the Scenes (How it works):

function outer() {
  let x = 100;
  return function inner() {
    console.log(x);
  };
}

let fn = outer(); // returns the inner function
fn(); // prints 100

//What happens here?
outer() //runs.

//It creates x = 100.

//Then it returns the inner function.

//But that inner function needs access to x.

//So JavaScript keeps the outer scope alive in memory — because the inner function still refers to it.

//This is called a Closure.
//A closure means: a function remembers the variables from where it was created — even if that outer function has finished executing.

//🧠 So in your words:
//🔒 If the function still needs the variable, the parent scope is not deleted from memory

//📦 It's kept hidden inside the function object (in its [[Scopes]] property)

//🧹 Only when no function needs it, JavaScript’s garbage collector removes it

//⚠️ Example with No Closure:
function test() {
  let a = 10;
}
test();
// 'a' is gone forever — no function is using it
//Here, variable a is deleted after test() runs, because no one needs it anymore.

//✅ Final Takeaway:
//If a function is still using the variable, the parent scope is not removed

//This is what enables closures in JavaScript

//The memory is kept safe and garbage collector won't touch it until it's no longer needed
//If an inner function is returned or saved, it retains a reference to its outer variables, and those variables live in the heap, not in the call stack anymore.