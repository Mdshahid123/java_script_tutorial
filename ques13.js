
for(let i=0;i<3;i++)
{
    setTimeout(()=>{
        console.log(i)
    },i*2000)

}

//how actually it work behined the scene

//all Stack and Execution Flow (for let)
//1. Global Execution Context (GEC)
//Created first, memory is allocated for for loop and setTimeout reference.

//|                  |
//|     GEC
//     for code only | ← Global context is created and stays until script ends.
//|__________________|

//2. First Iteration (i = 0)
//A new Block Execution Context (BEC-0) is created.

i = 0 

setTimeout() //is called → callback registered for 0ms.

BEC-0 //is popped after execution.

txt 
|                  |
|   BEC-0 (i=0)    |
|__________________|
|     GEC          |
|__________________|


//3. Second Iteration (i = 1)
BEC-1 //is created with i = 1

setTimeout() //registers callback for 2000ms.

//BEC-1 is popped
|                  |
|   BEC-1 (i=1)    |
|__________________|
|     GEC          |
|__________________|



//4. Similarly for i = 2, 3, 4
//Each time a new BEC is created with its own i, and setTimeout() is registered with the correct delay.

//After All BECs and GEC Finish
//Now nothing is on the call stack.

//After the set timeouts (0ms, 2000ms, ...), callbacks are moved from task queue to call stack, one-by-one by the event loop.

//✅ Callback Execution (One-by-One)
//When console.log(i) callback is pushed to the call stack:
|                  |
|  Callback(i=0)   | ← prints 0
|__________________|
Then:

|                  |
|  Callback(i=1)   | ← prints 1
|__________________|
…and so on.

//✅ Final Output (with let):

0   (after 0 sec)
1   (after 2 sec)
2   (after 4 sec)
3   (after 6 sec)
4   (after 8 sec)




//Step-by-Step Execution Flow for var


//1. Global Execution Context (GEC)
//Memory phase: i is declared using var, so it’s hoisted and initialized as undefined.

//Execution phase: loop begins, and each iteration mutates the same i variable.

|                  |
|  i: 5 (final)    |
|__________________| ← Only one Execution Context: GEC
There are no new Block Execution Contexts, because var is not block scoped.

🔄 Loop Iterations (All Use Same i)
Iteration 1: i = 0; registers callback to run after 0s.

Iteration 2: i = 1; registers callback to run after 2s.

Iteration 3: i = 2; registers callback to run after 4s.

...

//Iteration 5: i = 5; loop ends.

//But again, all callbacks capture the same reference to the i in GEC.

// What Happens After Loop Finishes?
i now holds 5 in GEC.

//All setTimeout() callbacks are waiting in the Web API environment.

//After the delays (0s, 2s, 4s…), callbacks are pushed into the task queue.

//The event loop moves them one-by-one to the call stack.

//When Callbacks Run
//Each of them accesses the same i from GEC, which is now 5.

|                                |
|Callback() → console.log(i) → 5
|_________________               |
//This happens for all five callbacks.

//    ❌ Final Output (with var):
5   (after 0 sec)
5   (after 2 sec)
5   (after 4 sec)
5   (after 6 sec)
5   (after 8 sec)

//Even though different delays were set, all callbacks print 5 because they share the same reference to i, which was mutated during the loop and ended as 5.



