//write a fucntion that allow you to do this

// var addSix=createBase(6)
// addSix(10)//return 16
// addSix(21)//retrun 27

function createBae(num)
{
    return function addSix(num2){
          return num+num2
    }
}

var addSix=createBae(6)
console.log(addSix(10))
console.log(addSix(21))