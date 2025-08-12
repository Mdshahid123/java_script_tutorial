//return the only detils  of those who scored more than 60
let students=[
    {name:"Kiyush",rollNumber:31,marks:80},
    {name:"Jenny",rollNumber:51,marks:69},
    {name:"Kaushal",rollNumber:16,marks:35},
    {name:"Dilpreet",rollNumber:7,marks:55},
]

//using normal loop

// let temp=[]

// for(let i=0;i<students.length;i++)
// {   if(students[i].marks>60)
//     temp.push(students[i])
// }

// console.log(temp)

//using foreach loop
// let temp=[]
// students.forEach((cv)=>{
//    if(cv.marks>60)
//    temp.push(cv)
// })
// console.log(temp)

//as we have to return selective lement of an array not all so we can apply here filter method yeh internally loop bhi lagayega ,and condition ke basis pe elemnt ko push kr dega in a new array and then it will return the that new array

let temp=students.filter((cv)=>{
    return cv.marks>60
})

console.log(temp)

