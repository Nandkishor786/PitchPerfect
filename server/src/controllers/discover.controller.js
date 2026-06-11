import StartupCard from "../models/StartupCard.js";
import InvestorCard from "../models/InvestorCard.js";
import InvestorPreferences from "../models/InvestorPreferences.js";
import FounderPreferences from "../models/FounderPreferences.js";
import Activity from "../models/Activity.js";
//User ke VIEW / WISHLIST / PITCH data MongoDB se nikalna hai.
const ACTIVITY_SCORE = {
  VIEW: 1,
  WISHLIST: 3,
  PITCH: 5,
};

/* ===============================
    INVESTOR → DISCOVER STARTUPS
  ================================ */
// export const discoverStartups = async (req, res) => {
//   try {
//     const startups  = await StartupCard.find({
//       visibility: "public",
//     }).sort({ updatedAt: -1 });

//     //  Mongo ka _id bhejo
//     res.json(startups);
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: "Failed to load startups" });
//   }
// };

export const discoverStartups = async (req, res) => {
  try {
    const userId = req.user.userId;

    const prefs = await InvestorPreferences.findOne({ userId });

    let query = { visibility: "public" };

    if (prefs) {
      if (prefs.industries?.length) {
        query.industries = {
          $in: prefs.industries.map((i) => i.toLowerCase()),
        };
      }

      if (prefs.startupStage?.length) {
        query.stage = { $in: prefs.startupStage.map((s) => s.toLowerCase()) };
      }
    }

    // 1️⃣ STRICT MATCH
    let startups = await StartupCard.find(query).sort({ updatedAt: -1 });

    // 2️⃣ FALLBACK (VERY IMPORTANT)
    let fallback = false;
    if (startups.length === 0) {
      fallback = true;
      startups = await StartupCard.find({ visibility: "public" })
        .sort({ updatedAt: -1 })
        .limit(20);
    }

    //  res.json({
    //   fallback,
    //   data: startups,
    // });

    //FETCH USER ACTIVITIES
    //response with recommedation
    const activities = await Activity.find({
      userId,
    });
    // SCORE ATTACH
    const scoredStartups = startups.map((startup) => {
      let score = 0;

      activities.forEach((act) => {
        if (
          act.targetType === "startup" &&
          act.targetId.toString() === startup._id.toString()
        ) {
          score += ACTIVITY_SCORE[act.type] || 0;
        }
      });

      return {
        ...startup.toObject(),
        activityScore: score,
      };
    });
    // SORT
    scoredStartups.sort((a, b) => {
      if (b.activityScore !== a.activityScore) {
        return b.activityScore - a.activityScore;
      }
      return new Date(b.updatedAt) - new Date(a.updatedAt);
    });
    //RETURN
    res.json({
      fallback,
      data: scoredStartups,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to load startups" });
  }
};
///preferences filter
// → fallback if empty
// → activity fetch
// → score calculation
// → sorting
// → response

/* ===============================
    FOUNDER → DISCOVER INVESTORS
  ================================ */

// export const discoverInvestors = async (req, res) => {
//   try {
//     const investors = await InvestorCard.find({
//       visibility: "public",
//     }).sort({ updatedAt: -1 });

//     res.json(investors);
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: "Failed to load investors" });
//   }
// };
export const discoverInvestors = async (req, res) => {
  try {
    const userId = req.user.userId;

    const prefs = await FounderPreferences.findOne({ userId });

    let query = { visibility: "public" };

    if (prefs) {
      if (prefs.industries?.length) {
        query.industries = {
          $in: prefs.industries.map((i) => i.toLowerCase()),
        };
      }

      if (prefs.investors?.length) {
        query.investorType = {
          $in: prefs.investors.map((i) => i.toLowerCase()),
        };
      }
    }

    // 1️⃣ STRICT MATCH
    let investors = await InvestorCard.find(query).sort({ updatedAt: -1 });

    // 2️⃣ FALLBACK
    let fallback = false;
    if (investors.length === 0) {
      fallback = true;
      investors = await InvestorCard.find({ visibility: "public" })
        .sort({ updatedAt: -1 })
        .limit(20);
    }

    // res.json({
    //   fallback,
    //   data: investors,
    // });

    ///response with recommendations...
    const activities = await Activity.find({
      userId,
    });
    const scoredInvestors = investors.map((investor) => {
      let score = 0;

      activities.forEach((act) => {
        if (
          act.targetType === "investor" &&
          act.targetId.toString() === investor._id.toString()
        ) {
          score += ACTIVITY_SCORE[act.type] || 0;
        }
      });

      return {
        ...investor.toObject(),
        activityScore: score,
      };
    });
    //sort
    scoredInvestors.sort((a, b) => {
      if (b.activityScore !== a.activityScore) {
        return b.activityScore - a.activityScore;
      }
      return new Date(b.updatedAt) - new Date(a.updatedAt);
    });
    //return
    res.json({
      fallback,
      data: scoredInvestors,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to load investors" });
  }
};

//recommendation :
// Backend decide करेगा kaunsa card upar dikheg
//User Action
// → Activity DB
// → Discover API
// → Activity score
// → Sorted feed
