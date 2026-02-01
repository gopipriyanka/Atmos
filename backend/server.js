const express = require("express");
const http = require("http");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");

const app = express();
const server = http.createServer(app);

// Middleware
app.use(cors({
  origin: "http://localhost:3000",
  methods: ["GET", "POST", "PUT", "DELETE"],
}));
app.use(express.json());

// DB connection
connectDB();

// 🔹 Socket.IO setup
const { Server } = require("socket.io");
const io = new Server(server, {
  cors: {
    origin: "http://localhost:3000",
    methods: ["GET", "POST"],
  },
});

// ⭐ Store io in app
app.set("io", io);

// ✅ IMPORTANT FIX — attach io to req
app.use((req, res, next) => {
  req.io = app.get("io");
  next();
});

// Routes
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/kudos", require("./routes/kudosRoutes"));
app.use("/api/pulse", require("./routes/pulseRoutes"));

// Socket connection
io.on("connection", (socket) => {
  console.log("Socket connected:", socket.id);

  socket.on("disconnect", () => {
    console.log("Socket disconnected:", socket.id);
  });
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
