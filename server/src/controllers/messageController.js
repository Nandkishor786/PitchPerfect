import Message from "../models/Message.js";

//  SEND MESSAGE
export const sendMessage = async (req, res) => {
  try {
    const sender = req.user.userId;
    const { receiver, text } = req.body;

    if (!receiver || !text) {
      return res.status(400).json({ message: "All fields required" });
    }

    const message = await Message.create({
      sender,
      receiver,
      text,
    });

    res.status(201).json(message);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

//  GET CHAT BETWEEN TWO USERS
export const getMessages = async (req, res) => {
  try {
    const userId = req.user.userId;
    const { receiverId } = req.params;

    const messages = await Message.find({
      $or: [
        { sender: userId, receiver: receiverId },
        { sender: receiverId, receiver: userId },
      ],
    }).sort({ createdAt: 1 });

    res.json(messages);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const markAsSeen = async (req, res) => {
  try {
    const currentUser = req.user.userId;
    const { senderId } = req.params;

    await Message.updateMany(
      { sender: senderId, receiver: currentUser, seen: false },
      { seen: true },
    );

    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

//unread count
export const getUnreadCount = async (req, res) => {
  try {
    const userId = req.user.userId;

    const count = await Message.countDocuments({
      receiver: userId,
      seen: false,
    });

    res.json({ count });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
