const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static("public"));

const users = {};

io.on("connection", (socket) => {

    socket.on("user joined", (username) => {

        users[socket.id] = username;

    });

    socket.on("chat message", (msg) => {

        io.emit("chat message", {
            user: users[socket.id],
            text: msg
        });

    });

    socket.on("image", (data)=>{
        io.emit("image", data);
    });

    socket.on("disconnect", () => {

        delete users[socket.id];

    });

});

const PORT = process.env.PORT || 3000;

server.listen(PORT,()=>{
console.log("Server running");
});