//calculate the sum of marks of all student of an given array

let students=[
    {name:"Kiyush",rollNumber:13,marks:80},
    {name:"Jenny",rollNumber:51,marks:69},
    {name:"Kaushal",rollNumber:16,marks:35},
    {name:"Dilpreet",rollNumber:7,marks:55},
]

//using normal loop
// let sum=0;
// for(let i=0;i<students.length;i++)
// {
//     sum=sum+students[i].marks
// }

// console.log(sum)

//using foreach loop-yeh sirf ak ak krke array ka element dega internally loop laga ke 
// let sum=0;
// students.forEach((cv)=>{
//     sum=sum+cv.marks
// })
// console.log(sum)

//using reduce method
//internlly yeh lopp bhi lagayega,and after performing a operation on each element it will return the result in single value so we have to give operation in a call back

let temp=students.reduce((accumulator,cv)=>{
     return accumulator=accumulator+cv.marks
},0)

console.log(temp)