//we are going to use Express.js for routing

//we start by importing the express module
const express = require('express');
const path = require("node:path");
const app = express();
const port = process.env.PORT || 3000;//this specifies the port number we are going to run the server


//
// app.get('/', (req, res) => {
//     res.sendFile(path.join(__dirname,'views', 'index.html'));
//     console.log("file has been sent")
//
//
// })//this will get the request of the server and return the file as response
// //the ^/$|index(.html)? in the parameter means that the path should start and end with a /
// //this is used when index file can be requested directly .
// //the (.html)? means that the extension is being rendered optionally
//
//
//
// app.get('/page', (req, res) => {
//     res.sendFile(path.join(__dirname,'views', 'page.html'));
//
//
//
// })
//
// app.get('/404page', (req, res) => {
//     res.sendFile(path.join(__dirname,'views', '404.html'));
// })
//
// app.get('/nopage', (req, res) => {
//     res.redirect(302,'/404page');
// })
// //route handling using next

app.get('/chain',(req, res,next) => {
    console.log("attempted to load chain.html but failed")
    next()

},(req, res,) => {
    res.send("Next function reached ")
})



app.listen(port, () => {
    console.log("Server is running on port " + port);
})



