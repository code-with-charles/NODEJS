const fspromises=require('fs').promises;
const path=require('path');

const fileops=async (params) =>{
    try {
        const data=await fspromises.readFile(path.join(__dirname,'files','new.txt'),'utf8',)
        console.log(data)
        const newdata=await fspromises.writeFile(path.join(__dirname,'files','newdata.txt'),'newdata file',)
        console.log('has been created')
        await fspromises.appendFile(path.join(__dirname,'files','newdata.txt'),'\n new line has been appended ')
        console.log('has been appended')
        await fspromises.rename(path.join(__dirname,'files','newdata.txt'),path.join(__dirname,'files','newdatarenamed.txt'))
        console.log('renamed the file')
        await fspromises.writeFile(path.join(__dirname,'files','tobedeleted.txt'),'no need of data')
        console.log("the file to unlink has been created ")

        await fspromises.unlink(path.join(__dirname,'files','tobedeleted.txt'))
        console.log('the file was deleted succesfully ')

       const pop= await fspromises.readFile(path.join(__dirname,'files','newdatarenamed.txt'),'utf8',)
       console.log((pop)) 
           
        
    } catch (err) {
        console.error(err)
        
    }
    
}
fileops()
//NB:note that while using promises all the erro are being caught by the try&catch block
//also we dont include (err,data)=>{} function