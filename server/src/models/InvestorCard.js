import mongoose from "mongoose";

const InvestorCardSchema = new mongoose.Schema(
  {
    investorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },

    name: String,
    firm: String,
    investorType: String,

    industries: [String],
    stages: [String],

    ticketSize: {
      min: Number,
      max: Number,
      label: String,
    },

    location: {
      city: String,
      country: String,
      region: String,
    },

    verified: { type: Boolean, default: false },

    visibility: {
      type: String,
      enum: ["draft", "public"],
      default: "draft",
    },

    // PROFILE LINKING
    profileLinked: {
      type: Boolean,
      default: false,
    },

    profileUserId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },
  },
  { timestamps: true }
);

export default mongoose.model("InvestorCard", InvestorCardSchema);
