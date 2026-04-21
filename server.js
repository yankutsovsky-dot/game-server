const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
    cors: {
        origin: "*"
    }
});

io.on("connection", (socket) => {
    console.log("Player connected:", socket.id);

    socket.on("join_room", (room) => {
        socket.join(room);
    });

    socket.on("player_move", (data) => {
        const rooms = Array.from(socket.rooms);
        const room = rooms[1];

        socket.to(room).emit("player_move", data);
    });

    socket.on("disconnect", () => {
        console.log("Player disconnected");
    });
});

app.get("/", (req, res) => {
    res.send("Socket server running");
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
    console.log("Server running on port", PORT);
});