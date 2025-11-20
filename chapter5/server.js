//we want to create a web server using Node.js
const port=2100
const http=require('http')
const path=require('path')
const fs=require('fs')//this will help us while reading a file

const server=http.createServer((req,res)=>{
    res.writeHead(200,{'Content-Type':'text/html'})//the 200 is the status code  then we e specifying that the file to be written of ot type html
    fs.readFile(path.join(__dirname,'index.html'),(err,data)=>{
        if (err){
            res.write("no file found.")
        }
        else{
            res.write(data)
            console.log("file read complete")

        }
        res.end()



    })
})//by using this function we are creating the servers

server.listen(port,(err)=>{
    if(err) throw err

    else
        console.log(`Server started on port ${port}`)

})//this function listens or activates the server



