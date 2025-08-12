//
function getItems(fruitList,favrouteFruit,...args){
    return [...fruitList,...args,favrouteFruit]
}

console.log(getItems(["banana","apple"],"pear","orange","shahid"))