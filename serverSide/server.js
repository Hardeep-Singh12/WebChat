require("dotenv").config();
const express = require("express");
const http = require("http");            
const cors = require("cors");
const { Server } = require("socket.io");
const dataBase = require("./backend/database");
const routes = require("./routes/userRoutes");
const homeroutes = require("./routes/homeRoutes");
const adminRouter = require("./routes/adminRoutes");
const socketHandler = require("./sokectio/soketIo"); 
const { Socket } = require("dgram");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors({
  origin: "http://localhost:5173",
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true
}));

app.use(express.json());
dataBase()
const server = http.createServer(app);

// Create socket.io server
const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173", // React frontend URL
    methods: ["GET", "POST"],
  },
});
socketHandler(io)

app.use("/user", routes)
app.use("/", homeroutes)
app.use("/api", adminRouter)

server.listen(PORT, () => {
  console.log(
    {
      message: "your server it live"
    }
  )
})