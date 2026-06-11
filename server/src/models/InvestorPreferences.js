import mongoose from "mongoose";

const InvestorPreferencesSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },

    // step 2
    industries: {
      type: [String], // industriesData
      default: [],
    },

    startupStage: {
      type: [String], // Pre-seed, Seed, Series A...
      default: [],
    },

    ticketSize: {
      type: String, // "$500K - $5M"
    },

    geography: {
      type: String, // "US & Canada"
    },

    goals: {
      type: [String], // Deal flow, Networking
      default: [],
    },

    // step 3
    designation: {
      type: String, // Partner, Principal
    },

    firmName: {
      type: String, // Sequoia Capital
    },
  },
  { timestamps: true }
);

export default mongoose.model("InvestorPreferences", InvestorPreferencesSchema);
