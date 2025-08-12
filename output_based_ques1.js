//ques-1 what is the diffrence b/w map and foreach

//first diffrence is map takes each element of an array one by one  and modified it and then return a new array with those modified value where as foreach Used to iterate over an array and perform a side effect (e.g., logging, modifying external variables) and it's return value is undfined

//second dfirrence is does't chnage the original array and for each also doesn't changed the original array(unless we modifi it manullay )

//third diffrnece is as map function return the array so it is chainable where foreach function is not chainable 

let arr=[1,4,3,2]
let newarr=arr.map((cv)=>{
    return cv+2
})
let newarr2=arr.forEach((cv,i)=>{
     arr[i]=cv+1
})

console.log(newarr,arr,newarr)