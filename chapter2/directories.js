//iin this section we are going to focus on making and deleting directories
 const fs=require('fs')

if (!fs.existsSync('./madedir')){
    fs.mkdir('./madedir',(err)=>{
        if (err) throw err
        console.log("dir created")
})//this creates a directory named makedir


}else(
    console.log("the dir does exists")
)

// // removing / deleting a directory

if(fs.existsSync('./madedir/delete')){
    fs.rmdir('./madedir/delete',(err)=>{
        if (err) throw err
        console.log("directory has been deleted")
})

}
