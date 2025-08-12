//map vs filter vs reduce

//first of all it is important to note that all these method we apply on array

//what is filter?:-it takes each element of an array and apply the condition statment aginst it if condtion return true then element get pushed in to the output array if the condtion return false then element does't get pushed in the array....in short filter return only those element in the ouput aray which fullfill the given condition

// const nums=[1,2,4,5,0]
// const moreThanTwo=nums.filter((num)=>{
//     return num>2
// })

// console.log("original array",nums)
// console.log("new  array",moreThanTwo)


//what is reduce method??:-it reduce the element of an array into the one value after operation

// const nums=[1,2,3,5,0]
// const sum=nums.reduce((acc,curr,i,arr)=>{
//     return acc+curr
// },0)//here if we don't take intial value for acc then it takes first element of an array
// console.log(sum)

