//what will be the ouptu
var length=4;

function callback()
{
    console.log(this.length);//3
}

const object={
    length:5,
    method: function method(){
        arguments[0]()
    },
};
object.method(callback,2,3);