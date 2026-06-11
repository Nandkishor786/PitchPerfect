import mongoose from "mongoose";

const InvestorProfileSchema = new mongoose.Schema(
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
    ticketSize: String,

    location: {
      city: String,
      country: String,
      region: String,
    },

    organizationType: String,
    investmentType: String,
    totalAUM: String,
    returnGoals: String,
    alignmentWithValues: String,
    sectors: [String],

    approachToImpact: {
      percentAUMAssessed: String,
      impactLead: String,
      sdgs: [String],
      attributingImpactShare: String,
    },

    impactMethodologies: {
      preInvestmentScreen: String,
      ghgMethods: [String],
      otherMethods: [String],
      publiclyReported: [String],
      projectionTimeframe: String,
    },

    website: String,
    impactReport: String,

    verified: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export default mongoose.model("InvestorProfile", InvestorProfileSchema);
