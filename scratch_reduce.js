//what is reduce??

//user 1 whi is defining it
Array.prototype.myreduce=function(cb,intialvalue)
{
     let accumulator=intialvalue
     for(let i=0;i<this.length;i++)
     {

    //     if(accumulator)
    //     accumulator=cb(accumulator,this[i],i,this)
    //     else
    //     {
    //        accumulator=this[i]
    //     }
         
       accumulator=accumulator?cb(accumulator,this[i],i,this):this[i]
     }
     

     return accumulator
}
//user 2 whu uses it
let arr=[3,2,1,5]
//let's sum the array
let value=arr.myreduce((accumulator,cv,i,oa)=>{
         return accumulator+cv
},0)
console.log(value)