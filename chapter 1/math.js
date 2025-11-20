//there are two main methods of export and require in node.js
//1. module.exports
//2. exports        
//method 1
const add=(a,b) => a+b
const sub=(a,b) => a-b
const divide=(a,b) => a/b
const multiply=(a,b) => a*b     
module.exports={add,sub,divide,multiply}
//method 2
// exports.add=add      
// exports.sub=sub
// exports.divide=divide
// exports.multiply=multiply        
//in index.js we can use require to import this file



