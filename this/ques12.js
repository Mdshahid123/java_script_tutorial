//
let user={
    name:"md shahid",
    greet(){
        return `hellow ${this.name}!`//user object
    },

    farewell:()=>{
        return `goodby ${this.name}`//window object
    }
}

console.log(user.greet())
console.log(user.farewell())