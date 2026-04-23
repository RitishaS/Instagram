let express = require("express");
let {createServer} = require("http");
let {Server} = require("socket.io");
let cors = require("cors");
const {log} = require("console");

let app = express(); //express ka server bannaya
app.use(cors());
let server = createServer(app); //http server bannaya using express
let io = new Server(server, { //io bhi chahiye http se
  cors: {
    origin: "*",
  }
});

io.on("connection", (socket)=>{ //first
    console.log("User is connected");
    socket.on("message", (data)=>{ //data means history,third
        io.emit("message", {...data,time:Date.now()}); //broadcasting message to all clients including sender
    });
    socket.on("disconnect", ()=>{
        console.log("User is disconnected");
    });
});

server.listen(3000, () => {
  console.log("Server is listening on port 3000");
});

