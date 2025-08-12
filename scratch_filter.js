//what is filter?:-it takes each element of an array and apply the condition statment aginst it if condtion return true then element get pushed in to the output array if the condtion return false then element does't get pushed in the array....in short filter return only those element in the ouput aray which fullfill the given condition
Array.prototype.myfilter=function(cb){
    let temp=[]
    for(let i=0;i<this.length ;i++){
        if(cb(this[i],i,this))
        {
            temp.push(this[i])
        }
    }
    return temp
}

let arr=[4,6,3,8]
let newarr=arr.myfilter((e,i,oa)=>{
    return e%2!=0
})
console.log(newarr)