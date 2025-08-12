//return the only detils  of those who scored more than 60 and roonumber  greater than 15
let students=[
    {name:"Kiyush",rollNumber:13,marks:80},
    {name:"Jenny",rollNumber:51,marks:69},
    {name:"Kaushal",rollNumber:16,marks:35},
    {name:"Dilpreet",rollNumber:7,marks:55},
]

//using normal loop

// let temp=[]

// for(let i=0;i<students.length;i++)
// {   if(students[i].marks>60&&students[i].rollNumber>15)
//     temp.push(students[i])
// }

// console.log(temp)

//using foreach loop-yeh hame ak ak krke array ka element dega internally loop lagayega on each elemnt so after reciving a  element at each iteration we can do anything what we want to do
// let temp=[]
// students.forEach((cv)=>{
//    if(cv.marks>60 && cv.rollNumber>15)
//    temp.push(cv)
// })
// console.log(temp)

//as we have to return selective elment of an array not all so we can apply here filter method yeh internally loop bhi lagayega ,and condition ke basis pe elemnt ko push kr dega in a new array and then it will return the that new array so hame yaha per na dummy array create kerna hai na hi loop laga na hai our nahi element ko puch krna hai bs hame condition provide ke dena hai call back function mai

let temp=students.filter((cv)=>{
    return cv.marks>60 && cv.rollNumber>15
})

console.log(temp)
