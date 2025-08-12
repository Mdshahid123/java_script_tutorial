//output

const settings={
    username:"piyush",
    level:"19",
    health:"90"
}
const data=JSON.stringify(settings,["level","health"])//it convert only level and health to json string
console.log(data)