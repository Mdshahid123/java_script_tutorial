//ouput

const shape={
    radius:10,
    diameter(){
        return this.radius*2
    },
    perimetr:()=>2*Math.PI *this.radius

}
console.log(shape.diameter())//20
console.log(shape.perimetr())//NAN