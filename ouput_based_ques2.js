//return thoe only name of student in capital letter

let students=[
    {name:"Kiyush",rollNumber:31,marks:80},
    {name:"Jenny",rollNumber:51,marks:69},
    {name:"Kaushal",rollNumber:16,marks:35},
    {name:"Dilpreet",rollNumber:7,marks:55},
]

//let newstudent=[]

//using normal loop
// for(let i=0;i<students.length;i++)
// {
//     newstudent.push(students[i].name.toUpperCase())
// }

// console.log(newstudent)



//using for eachloop

// students.forEach((cv)=>[
//         newstudent.push(cv.name.toUpperCase())
// ])

// console.log(newstudent)



//as we have to return each element but with modification so we can use map function

let newstudent=students.map((cv)=>{
    return cv.name.toUpperCase()
})

console.log(newstudent)

