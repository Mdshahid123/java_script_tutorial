//

let user={
    name:"md shahid",
    age:"24",
    getDetails()
    {
       console.log(this);//as caller object is  user so this is pointed to the user object
    },

}

user.getDetails()

//note let and const never wil be the part of window object