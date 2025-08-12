//create an calculator object

let calculator={
    read:function read(){
        this.a=Number(prompt("enter the number a"));
        this.b=Number(prompt("enter the number b"))
    },
    sum:function sum(){
        return this.a+this.b;

    },

    multiply:function multiply(){
        return this.a*this.b;
    }
}

calculator.read()
console.log(calculator.sum())
console.log(calculator.multiply())