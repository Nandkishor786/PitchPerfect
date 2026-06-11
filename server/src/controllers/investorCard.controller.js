import InvestorCard from "../models/InvestorCard.js";

/* ================= CREATE / UPDATE CARD ================= */
export const upsertInvestorCard = async (req, res) => {
  try {
    const investorId = req.user.userId;
    const data = req.body;

    const min = Number(req.body.ticketMin ?? 0);
    const max = Number(req.body.ticketMax ?? 0);

    if (min < 0 || max < 0 || min > max) {
      return res.status(400).json({
        message: "Invalid ticket size values",
      });
    }

    const ticketLabel =
      max >= 5_000_000
        ? "$5M+"
        : max >= 1_000_000
        ? "$1M – $5M"
        : max >= 250_000
        ? "$250K – $1M"
        : "$50K – $250K";

    const payload = {
      investorId,
      name: data.name,
      firm: data.firm,
      investorType: data.investorType,

      industries: Array.isArray(data.industries) ? data.industries : [],
      stages: Array.isArray(data.stages) ? data.stages : [],

      ticketSize: {
        min,
        max,
        label: ticketLabel,
      },

      location: data.location,
    };

    const card = await InvestorCard.findOneAndUpdate({ investorId }, payload, {
      new: true,
      upsert: true,
    });

    res.json(card);
  } catch (err) {
    console.error("InvestorCard save error:", err);
    res.status(500).json({ message: "Failed to save investor card" });
  }
};

/* ================= LOAD MY CARD ================= */
export const getMyInvestorCard = async (req, res) => {
  const card = await InvestorCard.findOne({
    investorId: req.user.userId,
  });

  res.json(card || null);
};

/* ================= VISIBILITY ================= */
export const makeInvestorCardPublic = async (req, res) => {
  const card = await InvestorCard.findOneAndUpdate(
    { _id: req.params.id, investorId: req.user.userId },
    { visibility: "public" },
    { new: true }
  );

  if (!card)
    return res.status(404).json({ message: "Investor card not found" });

  res.json({ message: "Investor card is now public" });
};

export const makeInvestorCardDraft = async (req, res) => {
  const card = await InvestorCard.findOneAndUpdate(
    { _id: req.params.id, investorId: req.user.userId },
    { visibility: "draft" },
    { new: true }
  );

  if (!card)
    return res.status(404).json({ message: "Investor card not found" });

  res.json({ message: "Investor card is now draft" });
};

/* ================= LINK PROFILE ================= */

// controllers/investorCard.controller.js
// controllers/investorCard.controller.js
export const linkInvestorProfile = async (req, res) => {
  const investorId = req.user.userId;
  const { profileUserId } = req.body;

  const card = await InvestorCard.findOneAndUpdate(
    { _id: req.params.id, investorId }, // ownership check
    {
      profileLinked: true,
      profileUserId,
    },
    { new: true }
  );

  if (!card) {
    return res.status(404).json({ message: "Investor card not found" });
  }

  res.json(card);
};
