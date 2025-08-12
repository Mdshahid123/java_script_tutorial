function chnageAgeAndRefrence(person)
{
   person.age=25
   person={
      name:"john",
      age:50
   }

   return person
}

const personobj1={
    name:"alex",
    age:30,
}

const personObj2=chnageAgeAndRefrence(personobj1)

console.log(personobj1)
console.log(personObj2)