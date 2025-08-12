
var a=5//it will be the part of window object

function getParam()//it will be also the part of window object
{
    console.log(this)//here caller object is window object so o/p will be the window object
}
getParam()

