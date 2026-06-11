import InvestorProfile from "../models/InvestorProfile.js";
import InvestorCard from "../models/InvestorCard.js";

/// COMPLETE INVESTOR PROFILE ROUTES

// FORM SAVE (CREATE / UPDATE)
// Investor apna profile create / update karta hai
// POST /api/investor-profiles
export const saveInvestorProfile = async (req, res) => {
  try {
    const investorId = req.user.userId;

    const profile = await InvestorProfile.findOneAndUpdate(
      { investorId },
      { ...req.body, investorId },
      { new: true, upsert: true }
    );

    res.json(profile);
  } catch (err) {
    res.status(500).json({
      message: "Failed to save investor profile",
    });
  }
};

// INVESTOR DASHBOARD PREVIEW
//nvestor apna hi profile dekhna chahta hai
//GET /api/investor-profiles/me

export const getMyInvestorProfile = async (req, res) => {
  try {
    const investorId = req.user.userId;

    const profile = await InvestorProfile.findOne({ investorId });

    res.json(profile || null);
  } catch {
    res.status(500).json({ message: "Failed to fetch profile" });
  }
};

// DIRECT INVESTOR ID FETCH
// GET /api/investor-profiles/:investorId
//Admin panel (future)
// Direct profile links
// Analytics / internal tools
export const getInvestorProfileByInvestor = async (req, res) => {
  try {
    const { investorId } = req.params;

    const profile = await InvestorProfile.findOne({ investorId });

    if (!profile) return res.status(404).json({ message: "Profile not found" });

    res.json(profile);
  } catch {
    res.status(500).json({ message: "Failed to fetch profile" });
  }
};

// GET /api/investor-profiles/by-investor-card/:cardId
// Founder → Investor card → View Profile
//GET /api/investor-profiles/by-card/:cardId
//Founder → Investor Card → View Profile
//Kaun use karta hai?
// Founder
// Founder Discover → Investor Card → View Profile
export const getInvestorProfileByCardId = async (req, res) => {
  try {
    const { cardId } = req.params;

    const card = await InvestorCard.findById(cardId);

    if (!card) {
      return res.status(404).json({
        message: "Investor card not found",
      });
    }

    // ONLY card controls access
    if (card.visibility !== "public") {
      return res.status(403).json({ message: "Investor profile is private" });
    }

    if (!card.profileLinked || !card.profileUserId) {
      return res.status(404).json({
        message: "Investor profile not linked",
      });
    }

    const profile = await InvestorProfile.findOne({
      investorId: card.profileUserId,
    });

    if (!profile) {
      return res.status(404).json({
        message: "Investor profile not found",
      });
    }

    // SUCCESS
    res.json(profile);
  } catch (err) {
    console.error(err);
    res.status(500).json({
      message: "Failed to fetch investor profile",
    });
  }
};
