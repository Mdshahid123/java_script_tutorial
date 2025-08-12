let user={
    name:"md shahid",
   logMessage(){
      console.log(this.name)
   }
}
setTimeout(function(){
    user.logMessage()
},1000);


//how  to bind the function to the user object instead of window object
