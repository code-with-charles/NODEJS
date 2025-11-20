//while dealing with big files  in the mudule of file sytem the one has to create a stream 
const fs=require('fs');
const path=require('path');
const rs=fs.createReadStream(path.join(__dirname,'files','lorem.txt'),{encoding:'utf8'})

rs.on('data',(outputdata)=>{
     console.log(outputdata)
})//this methonds listens for the incoming data fri=om the file

//we can also create a writable stream.

const ws=fs.createWriteStream(path.join(__dirname,'files','new-lorem.txt'),{encoding:'utf8'})

ws.on('data',(output)=>{
    console.log("writable lorem created")
})

rs.on('data',(output)=>{
    ws.write(output)
    console.log("completed")

})