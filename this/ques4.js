let user={
    name:"md shahid",
    age:"24",
    childobj:{
        newName:"roadside coder",
        getDetails()
        {
           console.log(this,this.newName,this.name);//as caller object is  childobj so this is pointed to the userobject so this.newname->"roadside coder" and this.name->undefined
        },
    }

}

user.childobj.getDetails()


