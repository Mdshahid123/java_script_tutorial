//when program become process then it get some space in ram
//this spce can be  divded in to four section
//1)code section-actual compiled code or machine instruction that give instruction to the cpu

//2)data section-genrally in js we don't have data section

//3)call-stack-as java script is a single thread programming language so it  uses a single call stack, not multiple    call stacks
   // call stack is a stack data structure (LIFO — Last In, First Out) that keeps track of function calls.

   //Whenever a function is called, a new execution context is created and pushed to the top of the stack. When the function returns, that context is popped off.

   //each execution context consists :-

    //1)lexical environment:it is implemented in singly linked list

       //-variable environment-primitive data types has fixed size and values of primitive data types is directly stored   in  vairable environment
       //values of non primitives and functions is stored in heap and their refrences is stored in environmental variable of stack
        //-Scope Chain Reference:References to outer environments for variable lookup.

   // 2)This Binding:The value of this inside the function (depends on how the function is called).

    //3)meta data:




   //4)heap section:-it stored dynamic memry and object like function object



//How Call Stack Works (with Diagram)
//whenever program or fucntion call in call stack then it work in two phase first is memory allocation phase and second phase is excution phase
var n = 2;

function square(num) {
  var ans = num * num;
  return ans;
}

var square2 = square(n);
var square4 = square(4);



