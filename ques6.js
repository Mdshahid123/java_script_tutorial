//return only name of the student who scored more than 60

let students=[
    {name:"Kiyush",rollNumber:13,marks:80},
    {name:"Jenny",rollNumber:51,marks:69},
    {name:"Kaushal",rollNumber:16,marks:35},
    {name:"Dilpreet",rollNumber:7,marks:55},
]

let temp=students.filter((cv)=>{
    return cv.marks>60
}).map((cv)=>{
    return cv.name
})
console.log(temp)