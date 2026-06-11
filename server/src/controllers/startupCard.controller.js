import mongoose from "mongoose";

import StartupCard from "../models/StartupCard.js";
import StartupProfile from "../models/StartupProfile.js";

//complete startupCard routes and profile linking

///Create / Update Card
export const upsertStartupCard = async (req, res) => {
  try {
    const founderId = req.user.userId;
    const data = req.body;
    const fundingLabel =
      data.fundingAsk?.max >= 5_000_000
        ? "$5M+"
        : data.fundingAsk?.max >= 1_000_000
          ? "$1M – $5M"
          : data.fundingAsk?.max >= 250_000
            ? "$250K – $1M"
            : "$50K – $250K";

    const payload = {
      ...data,
      fundingAsk: {
        ...data.fundingAsk,
        label: fundingLabel,
      },
    };

    const card = await StartupCard.findOneAndUpdate({ founderId }, payload, {
      new: true,
      upsert: true,
    });

    res.json(card);
  } catch (err) {
    res.status(500).json({ message: "Failed to save startup card" });
  }
};

//Load My Card
export const getMyStartupCard = async (req, res) => {
  const card = await StartupCard.findOne({
    founderId: req.user.userId,
  });

  res.json(card);
};

//Make Public / Draft
// export const makeStartupPublic = async (req, res) => {
//   const card = await StartupCard.findOne({
//     _id: req.params.id,
//     founderId: req.user.userId,
//   });

//   if (!card) {
//     return res.status(404).json({ message: "Startup card not found" });
//   }

//   // 🔒 REQUIRED CHECK
//   if (!card.profileLinked || !card.profileUserId) {
//     return res.status(400).json({
//       message: "Complete & link startup profile first",
//     });
//   }

//   card.visibility = "public";
//   await card.save();

//   res.json({ message: "Startup card is now public" });
// };

export const makeStartupPublic = async (req, res) => {
  const card = await StartupCard.findOneAndUpdate(
    {
      _id: req.params.id,
      founderId: req.user.userId,
    },
    { visibility: "public" },
    { new: true },
  );

  if (!card) {
    return res.status(404).json({ message: "Startup card not found" });
  }

  // if (!card.profileLinked || !card.profileUserId) {
  //   return res.status(400).json({
  //     message: "Link startup profile first",
  //   });
  // }

  // card.visibility = "public";
  // await card.save();

  res.json({ message: "Startup card is now public" });
};

export const makeStartupDraft = async (req, res) => {
  const card = await StartupCard.findOneAndUpdate(
    { _id: req.params.id, founderId: req.user.userId }, // 🔒 ownership check
    { visibility: "draft" },
    { new: true },
  );

  if (!card) {
    return res.status(404).json({ message: "Startup card not found" });
  }

  res.json({ message: "Startup card is now draft" });
};

//Link Profile
// export const linkStartupProfile = async (req, res) => {
//   const founderId = req.user.userId;
//   const { profileUserId } = req.body;

//   const card = await StartupCard.findOneAndUpdate(
//     { _id: req.params.id, founderId }, // 🔒 ownership check
//     {
//       profileLinked: true,
//       profileUserId,
//     },
//     { new: true }
//   );

//   if (!card) {
//     return res.status(404).json({ message: "Startup card not found" });
//   }

//   res.json(card);
// };

export const linkStartupProfile = async (req, res) => {
  try {
    console.log("REQ PARAM ID:", req.params.id);
    console.log("REQ BODY:", req.body);
    console.log("REQ USER:", req.user);

    const founderId = new mongoose.Types.ObjectId(req.user.userId);
    const profileId = new mongoose.Types.ObjectId(req.body.profileUserId);
    const cardId = new mongoose.Types.ObjectId(req.params.id);

    console.log("CASTED IDS OK");

    const profile = await StartupProfile.findOne({
      _id: profileId,
      founderId,
    });

    console.log("PROFILE FOUND:", profile);

    if (!profile) {
      return res.status(400).json({ message: "Invalid startup profile" });
    }

    const card = await StartupCard.findOneAndUpdate(
      { _id: cardId, founderId },
      { profileLinked: true, profileUserId: profile._id },
      { new: true },
    );

    console.log("CARD UPDATED:", card);

    if (!card) {
      return res.status(404).json({ message: "Startup card not found" });
    }

    res.json(card);
  } catch (err) {
    console.error("LINK PROFILE CRASH >>>", err);
    res.status(500).json({
      message: "Failed to link profile",
      error: err.message,
    });
  }
};
