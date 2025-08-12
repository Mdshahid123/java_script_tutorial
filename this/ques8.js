//object using class and how this is used in class
class user{
    constructor(n)
    {
        this.name=n
    }

    getName(){
          console.log(this.name)
    }
}

const userobj=new user("shahid")
console.log(userobj)
//in class this is pointed to the class object