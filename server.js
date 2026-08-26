const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static(__dirname + "/public"));

let votes = { red: 0, blue: 0, green: 0 };

io.on("connection", (socket) => {
  console.log("A user connected");

  // Send current votes when a new client joins
  socket.emit("updateVotes", votes);

  // Listen for votes
  socket.on("castVote", (color) => {
    if (votes[color] !== undefined) {
      votes[color]++;
      io.emit("updateVotes", votes); // broadcast updated results
    }
  });

  socket.on("disconnect", () => {
    console.log("A user disconnected");
  });
});

server.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
