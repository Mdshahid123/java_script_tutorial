var x=21
var fun=function(){
   console.log(x)
   var x=20

}
fun()

//above cod treated by the js engine as 

// function fun()
// {    var x
//     console.log(x)
//      x=21
// }