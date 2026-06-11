import mongoose from "mongoose";

const StartupCardSchema = new mongoose.Schema(
  {
    founderId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true, // 1 founder = 1 startup card
    },

    name: { type: String, required: true },
    tagline: String,

    industries: [String],
    stage: String,

    fundingAsk: {
      min: Number,
      max: Number,
      label: String,
    },

    teamSize: String,

    location: {
      city: String,
      country: String,
      region: String,
    },

    traction: {
      revenue: String,
      users: String,
      growth: String,
    },

    verified: { type: Boolean, default: false },
    visibility: {
      type: String,
      enum: ["draft", "public"],
      default: "draft",
    },

    profileLinked: { type: Boolean, default: false },
    profileUserId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },
  },
  { timestamps: true }
);

export default mongoose.model("StartupCard", StartupCardSchema);
