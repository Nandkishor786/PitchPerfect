import mongoose from "mongoose";

const startupProfileSchema = new mongoose.Schema(
  {
    founderId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true, // ek founder → ek profile
    },

    /* BASIC */
    name: String,
    tagline: String,
    logo: String,
    foundingYear: Number,

    sector: [String],
    industry: [String],

    location: {
      city: String,
      country: String,
      region: String,
    },

    /* FOUNDERS */
    founders: [
      {
        name: String,
        role: String,
        background: String,
      },
    ],

    teamSize: String,

    /* SUMMARY */
    summary: String,

    /* BUSINESS */
    problemStatement: String,
    solution: String,
    businessModel: String,
    productStage: String,

    /* TRACTION */
    traction: {
      revenue: String,
      users: String,
      growth: String,
    },

    /* FUNDING */
    funding: {
      raisedTillNow: String,
      currentRound: String,
      ask: {
        min: String,
        max: String,
        useOfFunds: String,
      },
    },
  },
  { timestamps: true }
);

export default mongoose.model("StartupProfile", startupProfileSchema);
