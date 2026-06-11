import Wishlist from "../models/Wishlist.js";

//wistlist routes do later

export const toggleWishlist = async (req, res) => {
  const { targetType, targetId } = req.body;
  const userId = req.user.userId;

  if (!targetType || !targetId) {
    return res.status(400).json({ message: "Invalid wishlist payload" });
  }

  const existing = await Wishlist.findOne({
    userId,
    targetType,
    targetId,
  });

  if (existing) {
    await existing.deleteOne();
    return res.json({ added: false });
  }

  await Wishlist.create({ userId, targetType, targetId });
  res.json({ added: true });
};

export const getMyWishlist = async (req, res) => {
  const items = await Wishlist.find({ userId: req.user.userId })
    .populate("targetId")
    .lean();

  const formatted = items
    .filter((i) => i.targetId) // safety
    .map((i) => ({
      id: i.targetId._id,
      type: i.targetType,
      payload: i.targetId,
    }));

  res.json(formatted);
};
