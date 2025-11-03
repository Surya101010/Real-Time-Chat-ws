"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const WebSocket = require("ws");
const wss = new WebSocket.WebSocketServer({ port: 8081 });
let allSockets = [];
wss.on("connection", (socket) => {
    socket.on("message", (message) => {
        //@ts-ignore
        const parsedMessage = JSON.parse(message);
        if (parsedMessage.type === "join") {
            allSockets.push({ socket, room: parsedMessage.payload.roomId });
        }
        if (parsedMessage.type === "chat") {
            const useroom = allSockets.find(x => x.socket === socket)?.room;
            for (let index = 0; index < allSockets.length; index++) {
                if (allSockets[index]?.room === useroom) {
                    allSockets[index]?.socket.send(parsedMessage.payload.message);
                }
            }
        }
    });
    socket.on("disconnect", () => {
        // allSockets=allSockets.filter(x=>x != socket)
    });
});
//# sourceMappingURL=index.js.map