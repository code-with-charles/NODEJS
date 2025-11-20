//to import a file we use require() method
//for example we we can import os module a path module 
const os=require('os')
let path=require('path')
console.log("this is the usage of the imported module(some):")  
console.log(os.type())
console.log(os.version())
console.log(os.homedir())
//now the path module
console.log(path.dirname(__filename))
console.log(path.basename(__filename))
console.log(path.extname(__filename))
