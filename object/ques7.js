//what's JSON.stringify and JSON.parse

const user={
    name:"piyush",
    age:24
}
 let jsonobj=JSON.stringify(user)//it convert the js object to the json string
      console.log(jsonobj)//`{"name":"piyush","age":24}`
      console.log(jsonobj.name)//undefined bcz name property doesn't exist
     let backobj=JSON.parse(jsonobj)//back to get a js object
     console.log(backobj.name)


