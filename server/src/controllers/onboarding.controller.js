import FounderPreferences from "../models/FounderPreferences.js";
import InvestorPreferences from "../models/InvestorPreferences.js";
import User from "../models/User.js";

//complete preferences

/* ====== FOUNDER ONBOARDING ============ */
export const saveFounderPreferences = async (req, res) => {
  try {
    const userId = req.user.userId;
    const { preferences } = req.body;

    if (
      !preferences ||
      !preferences.industries?.length ||
      !preferences.investors?.length
    ) {
      return res.status(400).json({
        message: "Preferences incomplete",
      });
    }

    const existing = await FounderPreferences.findOne({ userId });
    if (existing) {
      return res
        .status(400)
        .json({ message: "Founder preferences already submitted" });
    }

    await FounderPreferences.create({
      userId,
      ...preferences, //  ONLY preferences spread
    });

    await User.findByIdAndUpdate(userId, {
      preferencesCompleted: true,
    });

    const updatedUser = await User.findById(userId);

    res.status(201).json({
      message: "Founder onboarding completed",
      user: updatedUser, //  VERY IMPORTANT
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

//update
export const updateFounderPreferences = async (req, res) => {
  try {
    const userId = req.user.userId;
    const { preferences } = req.body;

    if (!preferences) {
      return res.status(400).json({
        message: "Preferences data is required",
      });
    }

    const existing = await FounderPreferences.findOne({ userId });

    if (!existing) {
      return res.status(404).json({
        message: "Preferences not found. Please complete onboarding first.",
      });
    }

    // 🔥 UPDATE (important)
    Object.assign(existing, preferences);

    await existing.save();
    await User.findByIdAndUpdate(userId, {
      preferencesCompleted: true,
    });
    const updatedUser = await User.findById(userId);

    res.status(200).json({
      message: "Preferences updated successfully",
      user: updatedUser,
      preferences: existing,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/* ======== INVESTOR ONBOARDING ============= */
export const saveInvestorPreferences = async (req, res) => {
  try {
    const userId = req.user.userId;
    const { preferences } = req.body;

    if (
      !preferences ||
      !preferences.industries?.length ||
      !preferences.startupStage?.length
    ) {
      return res.status(400).json({
        message: "Investor preferences incomplete",
      });
    }

    const existing = await InvestorPreferences.findOne({ userId });
    if (existing) {
      return res
        .status(400)
        .json({ message: "Investor preferences already submitted" });
    }

    await InvestorPreferences.create({
      userId,
      ...preferences, // ✅ IMPORTANT
    });

    await User.findByIdAndUpdate(userId, {
      preferencesCompleted: true,
    });

    const updatedUser = await User.findById(userId);

    res.status(201).json({
      message: "Investor onboarding completed",
      user: updatedUser, // 🔥 MUST return
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
  
//update
export const updateInvestorPreferences = async (req, res) => {
  try {
    const userId = req.user.userId;
    const { preferences } = req.body;

    if (!preferences) {
      return res.status(400).json({
        message: "Preferences data is required",
      });
    }

    const existing = await InvestorPreferences.findOne({ userId });

    if (!existing) {
      return res.status(404).json({
        message: "Preferences not found. Please complete onboarding first.",
      });
    }

    // 🔥 UPDATE (same as founder)
    Object.assign(existing, preferences);

    await existing.save();

    await User.findByIdAndUpdate(userId, {
      preferencesCompleted: true,
    });

    const updatedUser = await User.findById(userId);

    res.status(200).json({
      message: "Preferences updated successfully",
      user: updatedUser,
      preferences: existing,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/* ======== GET FOUNDER PREFERENCES =========== */
export const getFounderPreferences = async (req, res) => {
  try {
    const userId = req.user.userId;

    const preferences = await FounderPreferences.findOne({ userId });

    if (!preferences) {
      return res.status(404).json({
        message: "Founder preferences not found",
      });
    }

    res.json(preferences);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/*===== GET INVESTOR PREFERENCES ============ */
export const getInvestorPreferences = async (req, res) => {
  try {
    const userId = req.user.userId;

    const preferences = await InvestorPreferences.findOne({ userId });

    if (!preferences) {
      return res.status(404).json({
        message: "Investor preferences not found",
      });
    }

    res.json(preferences);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
