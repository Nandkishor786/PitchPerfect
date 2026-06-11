// server/src/models/Wishlist.js
import mongoose from "mongoose";

const wishlistSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    targetType: {
      type: String,
      enum: ["startup", "investor"],
      required: true,
    },

    targetId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      refPath: "targetTypeModel",
    },
  },
  { timestamps: true }
);

// 🔥 dynamic model resolution
wishlistSchema.virtual("targetTypeModel").get(function () {
  return this.targetType === "startup" ? "StartupCard" : "InvestorCard";
});

// 🔥 unique constraint
wishlistSchema.index(
  { userId: 1, targetType: 1, targetId: 1 },
  { unique: true }
);

export default mongoose.model("Wishlist", wishlistSchema);
