const socket = io();

function vote(color) {
  socket.emit("castVote", color);
}

socket.on("updateVotes", (votes) => {
  document.getElementById("results").textContent =
    `Red: ${votes.red}, Blue: ${votes.blue}, Green: ${votes.green}`;
});
