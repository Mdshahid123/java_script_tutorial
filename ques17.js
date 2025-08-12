// arrow function vs regular function

//first diffrence is-:syntax

//arrow function syntax
const fun=()=>{

}

//normal function  
function fun()
{
   
}

//second diffrence implicit return keyword
const fun=(num)=>num*num

//explicit return kwyword
function fun(num){
  return num*num
}

//argument keyword in normal function but not in arrow function
function fun()
{
      console.log(argument.length)
}
fun(3,4)

//not in arrow function
const fun=()=>{
    console.log(argument.length)//error
}

//this kweyword

//
const user={
    username:"md shahid",
    rc1:()=>{
        console.log(this.username)//undefined
    },
    rc2(){
        console.log(this.username)//md shahid
    }
}

user.rc1()
user.rc2()


