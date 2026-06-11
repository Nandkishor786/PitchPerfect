import mongoose from "mongoose";

const activitySchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    role: {
      type: String,
      enum: ["founder", "investor"],
      required: true,
    },
    type: {
      type: String,
      enum: ["VIEW", "WISHLIST", "PITCH"],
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
    },
  },
  { timestamps: true }
);

activitySchema.index({ userId: 1, targetType: 1, targetId: 1 });

export default mongoose.model("Activity", activitySchema);
// Ye tera recommendation ka fuel hai