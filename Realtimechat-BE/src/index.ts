import WebSocket = require("ws");

const wss = new WebSocket.WebSocketServer({port:8081});
let userCount=0;
wss.on("connection",(socket)=>{
   
    userCount++
     console.log("user connected #"+ userCount)
     socket.on("message",(message)=>{
        console.log("message recieved " +  message.toString())
        socket.send(message.toString()+": sent from the server")
     })
})
