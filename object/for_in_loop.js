// for...in loop in JavaScript is used to iterate over the enumerable properties (keys) of an object.

Syntax:
for (let key in object) {
  // code to execute
}


//How it works:
//key → Each property name (or index, if it's an array).

//object → The object (or array) whose keys you want to loop through.

//Example with Object:
const person = { name: "Shahid", age: 22, city: "Delhi" };

for (let key in person) {
  console.log(key, ":", person[key]);
}


Output:
name : Shahid
age : 22
city : Delhi


//Example with Array:
const colors = ["red", "green", "blue"];

for (let index in colors) {
  console.log(index, ":", colors[index]);
}
Output:
0 : red
1 : green
2 : blue

//⚠️ Note: For arrays, it's better to use for...of or forEach because for...in iterates over all enumerable properties, including inherited ones.

//Difference from for...of:
//for...in → Iterates keys/properties.

//for...of → Iterates values (works on iterables like arrays, strings, maps).

for (let value of colors) {
  console.log(value); // red, green, blue
}
