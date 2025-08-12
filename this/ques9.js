//
// function makeUser(){
//     return{
//         name:"john",
//         ref:this,

//     };
// }

// let user=makeUser()
// console.log(user.ref)//window object

//if we want to point this to return object then we have to make a function and then reten this
//exp

function makeUser(){
    return{
        name:"john",
        ref(){
            return this
    }
}
}

let user=makeUser()
console.log(user.ref())