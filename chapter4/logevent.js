const fs=require('fs')
const path=require("path")
const {v4:uuid} = require('uuid')//this module enable one to generate a specific id for each event
const {format} = require('date-fns')//we have imported the format method from the date library
const fspromises = require('fs').promises

let id=uuid()
//I want to output today's date using the date format
let date=format(new Date(),"yyyy-mm-dd\t HH:MM:SS")//this will ensure that the date is in the format of years-month and date

const logevents=async(message)=>{
    const datetime=`${format(new Date(),"yyyy-mm-dd \t HH:MM:SS")}`;
    const logitem=`${datetime},\t${message}\t${id}`

    try{
        if(!fs.existsSync('./logs/')){
            fs.mkdirSync('./logs/')
            console.log('directory created')
        }
        await fspromises.writeFile(path.join(__dirname,'logs','eventlog.txt'),logitem)
        await fspromises.appendFile(path.join(__dirname,'logs','eventlog.txt'),'\t\nthis line has been appended ')
        const data =await fspromises.readFile(path.join(__dirname,'logs','eventlog.txt'),{encoding:'utf8'})
        console.log(data)




    }catch (err) {
        console.log(err)

    }

}
module.exports = logevents