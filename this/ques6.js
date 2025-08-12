//
let user={
    name:"md shahid",
    age:24,

    childobj:{
        
        getDetails:()=>
        {
            console.log(this);//arrow function don't has own this so it is using the parent this here from the gec and as we know that in gec this is pointed to the window object
        },
    }
        
    

}

user.childobj.getDetails()

