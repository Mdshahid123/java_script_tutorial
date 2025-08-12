
let user={
    name:"md shahid",
   logMessage(){
      console.log(this.name)
   }
}

setTimeout(user.logMessage,4000);

// 🧠 Your Question:
// When the callback function (user.logMessage) is pushed to the call stack after 1 second, why is this not pointing to the user object?

//✅ Short Answer:
//Because you passed the function without its object context.

//🔥 Key Rule in JavaScript:
//In JavaScript, how a function is called (not where it was defined or passed) determines what this refers to.

//🧪 Let's break it down with your code
// const user = {
//     name: "md shahid",
//     logMessage() {
//         console.log(this.name);
//     }
// };

//setTimeout(user.logMessage, 1000); // 🚨 function passed without context
//What you’re doing here:
//You're passing user.logMessage (a function reference) to setTimeout.

//But you're not calling it as user.logMessage(), you're just passing the function:
//setTimeout(user.logMessage, 1000);
//So when it’s finally executed by setTimeout, it's run as a regular function, like this:

// function callback() {
//     user.logMessage(); // ✅ this would be fine
// }

//setTimeout(callback, 1000);
//But in your case, it’s run like this:
// setTimeout(() => {
//     logMessage(); // ❌ without any object
// }, 1000);
//📌 So What Happens to this?
//When a function is called normally (e.g. logMessage()), not as a method (user.logMessage()), then:

//n non-strict mode: this becomes the global object (window)

//In strict mode: this is undefined

//That’s why this.name becomes undefined.

// ✅ How to Fix It
// If you want to make sure this refers to the user object, you have 3 options:

// ✅ Option 1: Use .bind() to lock this to user
// js
// Copy
// Edit
// setTimeout(user.logMessage.bind(user), 1000);
// ✅ Option 2: Use an arrow function (closure captures user)
// js
// Copy
// Edit
// setTimeout(() => user.logMessage(), 1000);
// ✅ Option 3: Store in a variable
// js
// Copy
// Edit
// const log = user.logMessage;
// setTimeout(() => log.call(user), 1000);
// 🧠 Key Takeaway
// In JavaScript, this is dynamic — it depends on how the function is called, not where it's defined or passed.
// When you pass a method like user.logMessage to setTimeout, it loses its connection to user.

