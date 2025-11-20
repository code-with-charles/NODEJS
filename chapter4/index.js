const logevents = require("./logevent")
//let's import the events class
const EventEmitters = require("events")
class MyEmitter  extends EventEmitters {}

const emitter = new MyEmitter()
//now let's activate the listener

emitter.on("log", (msg) => logevents(msg)

)
emitter.emit("log","\nlog event emitted")
console.log("emmitted successfully")

