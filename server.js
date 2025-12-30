const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static("public"));

function generateRoomCode() {
    return Math.random().toString(36).substring(2, 8).toUpperCase();
}

io.on("connection", (socket) => {

    socket.on("create-room", () => {
        const room = generateRoomCode();
        socket.join(room);
        socket.emit("room-created", room);
    });

    socket.on("join-room", (room) => {
        socket.join(room);
        socket.to(room).emit("system", "A user joined the group");
    });

    socket.on("message", (data) => {
        io.to(data.room).emit("message", data);
    });

    socket.on("file", (data) => {
        io.to(data.room).emit("file", data);
    });

});

const PORT = process.env.PORT || 3000;
server.listen(PORT, "0.0.0.0", () => {
    console.log("Server running on port " + PORT);
});
