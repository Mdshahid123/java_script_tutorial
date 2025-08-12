//what's shallow copy and deep copy
//shallow copy

// let obj1={
//     name:"md shahid",
//     age:24,
//     college:"bpit"
// }

//let obj2=obj1//here obj2 also pointed to the same object as obj1 so we do  any changes in obj2 it actullay chnage in obj1
//let see the exapmle
//obj2.name="wasid"
//console.log(obj1)//{name:"wasid",age=24,college:bpit}
//console.log(obj2)//{name:"wasid",age=24,college:bpit}

//so we don't want to happen this so we have to create another empty object for obj2 and we have to copy the all properties of obj1 into the obj2 so that obj1 and obj2 has own separate memory this is called shallow copy
// let obj3={...obj1} or object.assign({},obj1)
// obj3.name="wasid"
// console.log(obj1)
// console.log(obj3)

//above is working fine but problem is created when object has another object or array(nested object or array)as a poperties that pointed to the another memory location outside the object so when we do shallow copy like above then refrence is copy not the actual properties of nested object copy in this case both object is pointed the the same neted object or array

//for example

// let obj4={
//     name:"md shahid",
//     age:24,
//     face:{
//          colour:"fair",
//          shape:"v"
//     }
// }
//let obj5=Object.assign({},obj4)
//or
//let obj5={...obj4}//here obj 5 also pointed to the same nested memory face bcz here we copy the only properties of obj4 and store it in creating another object

//obj5.face.colour="dark"
//obj5.name="sharukh"
//console.log(obj4)//{name:"md shahid", age:24,face:{colour:"dark",shape:"v"}}
//console.log(obj5)//{name:"sharukh", age:24,face:{colour:"dark",shape:"v"}}

//so now we have to deep copy
let original = {
  name: "Shahid",
  address: {
    city: "Delhi"
  },
  fun:function(){
    console.log("shahid")
  }
};

// let deep = JSON.parse(JSON.stringify(original));

// deep.address.city = "Mumbai";

// console.log(original); // ➝ "Delhi" (✅ not affected)
// console.log(deep); // ➝ "Delhi" (✅ not affected)

 //Limitation of JSON.parse(JSON.stringify()):
//❌ Doesn’t work with functions, undefined, Date, Map, Set, circular references.




//so we have to do best deep for this  we can use build in library like structuredClone() ✅ (modern built-in browser API) Lodash → _.cloneDeep(obj)

//method 1
let deep = tructuredClone(original);
deep.address.city = "Mumbai";
console.log(original); // ➝ "Delhi" (✅ not affected)
console.log(deep);

//method 2
//npm install lodash
const _ = require('lodash');
let deepCopy = _.cloneDeep(original);
deep.address.city = "Mumbai";
console.log(original); // ➝ "Delhi" (✅ not affected)
console.log(deep);


