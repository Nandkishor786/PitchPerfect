import StartupProfile from "../models/StartupProfile.js";
import StartupCard from "../models/StartupCard.js";

/// //complete founder profile routees

//FORM SAVE KARNE KE LIYE
export const saveStartupProfile = async (req, res) => {
  try {
    const founderId = req.user.userId;

    const profile = await StartupProfile.findOneAndUpdate(
      { founderId },
      { ...req.body, founderId },
      { new: true, upsert: true }
    );

    //  AUTO-LINK HATA DIYA
    res.json(profile);
  } catch (err) {
    res.status(500).json({
      message: "Failed to save startup profile",
    });
  }
};

// FOUNDER DASHBOARD PREVIEW
export const getMyStartupProfile = async (req, res) => {
  try {
    const founderId = req.user.userId;

    const profile = await StartupProfile.findOne({ founderId });

    res.json(profile || null);
  } catch {
    res.status(500).json({ message: "Failed to fetch profile" });
  }
};

//DIRECT FOUNDER ID SE FETCH
//GET /api/startup-profiles/:founderId
// Admin panel
// Direct profile links
// Future analytics
export const getStartupProfileByFounder = async (req, res) => {
  try {
    const { founderId } = req.params;

    const profile = await StartupProfile.findOne({ founderId });

    if (!profile) return res.status(404).json({ message: "Profile not found" });

    res.json(profile);
  } catch {
    res.status(500).json({ message: "Failed to fetch profile" });
  }
};

//GET /api/startup-profiles/by-startup/:startupId
//Kaun use karta hai?
//Investor
// Founder card ke View Profile button se

export const getStartupProfileByStartupId = async (req, res) => {
  try {
    const { startupId } = req.params;

    // ✅ Investor sirf PUBLIC card dekh sakta hai
    const card = await StartupCard.findOne({
      _id: startupId,
      visibility: "public",
    });

    if (!card) {
      return res.status(404).json({
        message: "Startup profile not available",
      });
    }

    // ✅ Profile owner hamesha founderId hota hai
    const profile = await StartupProfile.findOne({
      founderId: card.founderId,
    });

    if (!profile) {
      return res.status(404).json({
        message: "Startup profile not available",
      });
    }

    res.json(profile);
  } catch (err) {
    res.status(500).json({
      message: "Failed to fetch startup profile",
    });
  }
};
