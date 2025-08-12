//what is destructring in js
let user={
    name:"piyush",
    age:24,
    fullName:{
        first:"md",
        last:"shahid"
    }
}
let name="md shahid"
//const{name:myname}=user
//console.log(myname)
const{fullName:{first}}=user
console.log(first)
