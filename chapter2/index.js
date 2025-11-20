const fs=require('fs')
const path=require('path')


// fs.readFile(path.join(__dirname,'files','pops.txt'),'utf8', (err, data)=> {
//   if (err) throw err
//   console.log(data);
// });

// fs.appendFile(path.join(__dirname,'files','pops.txt'),'\n\n this line was appended using the append method ',(err)=>{
//   if (err) throw err
//   console.log('message appended ')

// })//this method add the message to an existing file 


// fs.unlinkSync(path.join(__dirname,'files','poped.txt'), (err, data)=> {
//   if (err) throw err
//   console.log('folder deleted')
// });

const location=path.join(__dirname,'files','poped.txt')
fs.writeFile(location, 'hello new file',(err,data)=> {
  if (err) throw err

  else console.log('file has been created');
});

fs.readFile(location,'utf8',(err,data)=>{
  if (err) throw err

  console.log('this is the data read',data)
})
