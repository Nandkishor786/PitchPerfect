import Connection from "../models/Connection.js";

/* ================= SEND REQUEST ================= */
export const sendConnectionRequest = async (req, res) => {
  try {
    const senderId = req.user.userId;
    const { receiverId, receiverRole } = req.body;

    if (senderId === receiverId) {
      return res.status(400).json({ message: "Cannot connect to yourself" });
    }
    const exists = await Connection.findOne({
      $or: [
        { senderId, receiverId },
        { senderId: receiverId, receiverId: senderId },
      ],
    });

    if (exists) {
      return res.status(400).json({ message: "Request already sent" });
    }
    const request = await Connection.create({
      senderId,
      receiverId,
      senderRole: req.user.role,
      receiverRole,
    });
    res.json(request);
  } catch (err) {
    res.status(500).json({ message: "Failed to send request" });
  }
};

/* ================= ACCEPT ================= */
export const acceptConnection = async (req, res) => {
  const connection = await Connection.findOneAndUpdate(
    {
      _id: req.params.id,
      receiverId: req.user.userId,
    },
    { status: "accepted" },
    { new: true },
  );

  res.json(connection);
};

/* ================= REJECT ================= */
export const rejectConnection = async (req, res) => {
  const connection = await Connection.findOneAndUpdate(
    {
      _id: req.params.id,
      receiverId: req.user.userId,
    },
    { status: "rejected" },
    { new: true },
  );

  res.json(connection);
};

/* ================= GET REQUESTS ================= */
// export const getMyRequests = async (req, res) => {
//   const requests = await Connection.find({
//     receiverId: req.user.userId,
//     status: "pending",
//   });

//   res.json(requests);
// };

export const getMyRequests = async (req, res) => {
  try {
    const userId = req.user.userId;
    const role = req.user.role;

    let requests;
 
    if (role === "founder") {
      // incoming requests
      requests = await Connection.find({
        receiverId: userId,
      })
        .populate("senderId", "name profilePic") //  ADD
        .populate("receiverId", "name profilePic") // ADD
        .sort({ createdAt: -1 });
    } else {
      // investor → sent requests (ALL statuses)
      requests = await Connection.find({
        senderId: userId,
      })
        .populate("senderId", "name profilePic") //  ADD
        .populate("receiverId", "name profilePic") //  ADD
        .sort({ createdAt: -1 });
    }
    res.json(requests);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch requests" });
  }
};
export const getConnectionStatus = async (req, res) => {
  try {
    const userId = req.user.userId;
    const otherUserId = req.params.userId;
    const connection = await Connection.findOne({
      $or: [
        { senderId: userId, receiverId: otherUserId },
        { senderId: otherUserId, receiverId: userId },
      ],
    });
    res.json(connection || null);
  } catch (err) {
    res.status(500).json({ message: "Failed to get connection status" });
  }
};
