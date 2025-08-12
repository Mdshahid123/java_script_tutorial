//what will be the ouptu

var length=4;

function callback()
{
    console.log(this.length);//4
}

const object={
    length:5,
    method: function method(fn){
          fn();
    },
};

object.method(callback);