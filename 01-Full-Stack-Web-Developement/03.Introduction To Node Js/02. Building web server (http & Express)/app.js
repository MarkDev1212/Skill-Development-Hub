const os = require('os');
const fs = require('fs');
//to know the free up memory space of our computer ram
const freeMemory = os.freemem()
console.log(freeMemory)

// to now our leatest os plat form name i use this command to know by node 
const platForm = os.platform()

console.log(platForm) //output: win32

const readFile = fs.readFile('./README.md','utf8',(err,data) => {
   if(err){
    console.log(err)
    return;
   }
   console.log(data)

}) 
