import express from "express";
import {
  sendMessage,
  getMessages,
  markAsSeen,
  getUnreadCount,
} from "../controllers/messageController.js";
import authMiddleware from "../middleware/auth.middleware.js";

const router = express.Router();

// send message
router.post("/send", authMiddleware, sendMessage);

router.get("/unread/count", authMiddleware, getUnreadCount);

// get messages
router.get("/:receiverId", authMiddleware, getMessages);

router.put("/seen/:senderId", authMiddleware, markAsSeen);
export default router;
