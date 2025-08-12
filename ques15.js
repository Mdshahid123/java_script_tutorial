//params vs argument


// function fun(num1,num2)//params or parameter
// {

// }

// fun(5)//arguments

//ques based on params and arguments

// function fun(num1,num2)
// {
//     console.log(num1,num2)//5,6
// }

// fun(5,6)


// function fun(num1,num2)
// {
//     console.log(num1,num2)//it also print 5 ,6
// }

// let arr=[5,6]
// fun(...arr)//here it is a spread operator it unpaked the packed data or it send the value of array as a indivisual argument

// function fun(...num1)//here this is rest operator it paked the unpaked or indivisual argument into the array and it always placed in at last argument
// {
//     console.log(num1)//[5,6]
// }

// fun(5,6)

function fun(num1,num2,...num)
{
    console.log(num1,num2,num)//1,2, and [3,4,5,6]
}
fun(1,2,3,4,5,6)



