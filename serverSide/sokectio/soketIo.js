
function HandleSocket(io) {
  io.on("connection", (socket) => {
    console.log("User connected:", socket.id)

    socket.on("sendMessage", (data) => {
      console.log("Strat");
      console.log("Message received:", data)
      io.emit("resiveMassage", data)
      console.log("it send resivedata");

    })

    socket.on("disconnect", () => {
      console.log("User disconnected:", socket.id)
    })
  })
}
module.exports = HandleSocket  