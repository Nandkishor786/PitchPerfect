import mongoose from "mongoose";

const FounderPreferencesSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },

    // step 2
    industries: {
      type: [String], // IndustriesData
      default: [],
    },

    investors: {
      type: [String], // Investor_Type (Angel, VC, Corporate)
      default: [],
    },

    fundingStage: {
      type: String, // Pre-seed, Seed, Series A...
    },

    ticketSize: {
      type: String, // "$100K - $500K"
    },

    geography: {
      type: String, // "San Francisco Bay Area"
    },

    reasons: {
      type: [String], // Fundraising, Networking, Mentorship
      default: [],
    },

    // step 3
    designation: {
      type: String, // CEO, CTO
    },

    startupName: {
      type: String, // Optional
    },
  },
  { timestamps: true }
);

export default mongoose.model("FounderPreferences", FounderPreferencesSchema);
