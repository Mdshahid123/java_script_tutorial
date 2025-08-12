//pridict the output

const func=(function (a){
    delete a;
    return a;
})(5)
console.log(func)//5 bcz delete keyword is used only in objct to delete the proprties of an object