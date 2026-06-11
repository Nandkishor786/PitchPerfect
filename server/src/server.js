import dotenv from "dotenv";
dotenv.config();

import app from "./app.js";
import connectDB from "./config/db.js";
import http from "http";
import { Server } from "socket.io";

const PORT = process.env.PORT || 5000;

// connect DB
connectDB();

const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
  },
});
// start server
let onlineUsers = {};

//  SOCKET LOGIC
io.on("connection", (socket) => {
  // console.log("User connected:", socket.id);

  // user register
  socket.on("addUser", (userId) => {
    onlineUsers[userId] = socket.id;
    io.emit("getOnlineUsers", Object.keys(onlineUsers));
  });

  // send message
  socket.on("sendMessage", ({ sender, receiver, text }) => {
    const receiverSocket = onlineUsers[receiver];

    if (receiverSocket) {
      io.to(receiverSocket).emit("receiveMessage", {
        sender,
        text,
      });
    }
  });

  socket.on("typing", ({ sender, receiver }) => {
    const receiverSocket = onlineUsers[receiver];

    if (receiverSocket) {
      io.to(receiverSocket).emit("typing", { sender });
    }
  });

  socket.on("seenMessages", ({ sender }) => {
    const senderSocket = onlineUsers[sender];

    if (senderSocket) {
      io.to(senderSocket).emit("messagesSeen");
    }
  });
  socket.on("disconnect", () => {
    for (let userId in onlineUsers) {
      if (onlineUsers[userId] === socket.id) {
        delete onlineUsers[userId];
      }
    }

    console.log("User disconnected:", socket.id);
    io.emit("getOnlineUsers", Object.keys(onlineUsers)); // 🔥 update
  });
});

// IMPORTANT: app.listen → server.listen
server.listen(PORT, "0.0.0.0", () => {
  console.log(`🚀 Server running on port ${PORT}`);
});

// db.js-make mongodb setup
// app.js-make express server setup
// server.js-like key of car to start the engin(app.js or server
