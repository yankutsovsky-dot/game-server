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

    // JOIN ROOM
    socket.on("join_room", (room) => {
        socket.join(room);
        console.log(`${socket.id} joined ${room}`);
    });

    // PLAYER MOVE
    socket.on("player_move", (data) => {
        const rooms = Array.from(socket.rooms);
        const room = rooms[1];

        if (room) {
            socket.to(room).emit("player_move", data);
        }
    });

    // PLAYER SHOOT
    socket.on("player_shoot", (data) => {
        const rooms = Array.from(socket.rooms);
        const room = rooms[1];

        if (room) {
            socket.to(room).emit("player_shoot", data);
        }
    });

    // PLAYER HIT
    socket.on("player_hit", (data) => {
        const rooms = Array.from(socket.rooms);
        const room = rooms[1];

        if (room) {
            socket.to(room).emit("player_hit", data);
        }
    });

    //GameOver
    socket.on("player_won", (data) => {
        const room = Array.from(socket.rooms).find(r => r !== socket.id);
    
        if (room) {
            socket.to(room).emit("player_won", data);
        }
    });

    // DISCONNECT
    socket.on("disconnect", () => {
        console.log("Player disconnected:", socket.id);
    });
});

app.get("/", (req, res) => {
    res.send("Socket server running");
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
    console.log("Server running on port", PORT);
});
