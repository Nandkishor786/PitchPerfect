import Activity from "../models/Activity.js";
import StartupCard from "../models/StartupCard.js";
import InvestorCard from "../models/InvestorCard.js";

/* ================= DATE HELPERS ================= */
const startOfWeek = (date) => {
  const d = new Date(date);
  const day = d.getDay(); // 0-6
  const diff = d.getDate() - day + (day === 0 ? -6 : 1); // Monday
  d.setDate(diff);
  d.setHours(0, 0, 0, 0);
  return d;
};

const endOfWeek = (date) => {
  const d = startOfWeek(date);
  d.setDate(d.getDate() + 7);
  return d;
};
/* ================================================= */

const ACTIVITY_TEXT = {
  VIEW: "viewed",
  WISHLIST: "added to wishlist",
  PITCH: "sent a pitch to",
};

export const logActivity = async (req, res) => {
  const { type, targetType, targetId } = req.body;

  await Activity.create({
    userId: req.user.userId,
    role: req.user.role,
    type,
    targetType,
    targetId,
  });

  res.json({ success: true });
};

//get activity to show the sms for user
// Bas ab read karna hai.
//Investor Dashboard Feed
/* ================= INVESTOR FEED ================= */
export const getInvestorActivityFeed = async (req, res) => {
  try {
    const userId = req.user.userId;

    const activities = await Activity.find({
      userId,
      targetType: "startup",
    })
      .sort({ createdAt: -1 })
      .limit(20);

    const startupIds = activities.map((a) => a.targetId);

    const startups = await StartupCard.find({
      _id: { $in: startupIds },
    });

    const startupMap = {};
    startups.forEach((s) => {
      startupMap[s._id.toString()] = s;
    });

    const feed = activities.map((a) => {
      const startupName =
        startupMap[a.targetId.toString()]?.name || "a startup";

      return {
        _id: a._id,
        type: a.type,
        message: `You ${ACTIVITY_TEXT[a.type]} ${startupName}`,
        createdAt: a.createdAt,
      };
    });

    res.json(feed);
  } catch {
    res.status(500).json({ message: "Failed to load investor feed" });
  }
};

//Founder Dashboard Feed
/* ================= FOUNDER FEED ================= */
export const getFounderActivityFeed = async (req, res) => {
  try {
    const founderId = req.user.userId;

    // 1️⃣ Founder ke startups
    const startups = await StartupCard.find({ founderId }).select("_id");

    if (!startups.length) {
      return res.json([]);
    }

    const startupIds = startups.map((s) => s._id);

    // 2️⃣ Investor activities on founder startups ONLY
    const activities = await Activity.find({
      role: "investor",
      targetType: "startup",
      targetId: { $in: startupIds },
      type: { $in: ["VIEW", "WISHLIST", "PITCH"] },
    })
      .sort({ createdAt: -1 })
      .limit(20);

    // 3️⃣ Feed response
    const feed = activities.map((a) => ({
      _id: a._id,
      type: a.type,
      message: `An investor ${ACTIVITY_TEXT[a.type]} your startup`,
      createdAt: a.createdAt,
    }));

    res.json(feed);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to load founder feed" });
  }
};

///Founder Dashboard stats
export const getFounderStats = async (req, res) => {
  try {
    const founderId = req.user.userId;

    // 1️⃣ Founder startups
    const startups = await StartupCard.find({ founderId }).select("_id");
    const startupIds = startups.map((s) => s._id);

    if (!startupIds.length) {
      return res.json({
        profileViews: { value: 0, change: "No data" },
        pitchesSent: { value: 0, change: "No data" },
        interestedInvestors: { value: 0, change: "No data" },
        responseRate: { value: 0, change: "No data" },
      });
    }

    // Dates
    const now = new Date();
    const thisWeekStart = startOfWeek(now);
    const lastWeekStart = new Date(thisWeekStart);
    lastWeekStart.setDate(lastWeekStart.getDate() - 7);

    // 2️⃣ PROFILE VIEWS
    const profileViewsTotal = await Activity.countDocuments({
      role: "investor",
      type: "VIEW",
      targetType: "startup",
      targetId: { $in: startupIds },
    });

    const profileViewsThisWeek = await Activity.countDocuments({
      role: "investor",
      type: "VIEW",
      targetType: "startup",
      targetId: { $in: startupIds },
      createdAt: { $gte: thisWeekStart },
    });

    const profileViewsLastWeek = await Activity.countDocuments({
      role: "investor",
      type: "VIEW",
      targetType: "startup",
      targetId: { $in: startupIds },
      createdAt: { $gte: lastWeekStart, $lt: thisWeekStart },
    });

    const profileViewsChange = profileViewsThisWeek - profileViewsLastWeek;

    // 3️⃣ INTERESTED INVESTORS
    const interestedTotal = await Activity.countDocuments({
      role: "investor",
      type: "WISHLIST",
      targetType: "startup",
      targetId: { $in: startupIds },
    });

    const interestedThisWeek = await Activity.countDocuments({
      role: "investor",
      type: "WISHLIST",
      targetType: "startup",
      targetId: { $in: startupIds },
      createdAt: { $gte: thisWeekStart },
    });

    // 4️⃣ PITCHES SENT
    const pitchesTotal = await Activity.countDocuments({
      role: "founder",
      type: "PITCH",
      userId: founderId,
    });

    const pitchesThisWeek = await Activity.countDocuments({
      role: "founder",
      type: "PITCH",
      userId: founderId,
      createdAt: { $gte: thisWeekStart },
    });

    // 5️⃣ RESPONSE RATE
    const responseRate =
      pitchesTotal === 0
        ? 0
        : Math.round((interestedTotal / pitchesTotal) * 100);

    res.json({
      profileViews: {
        value: profileViewsTotal,
        change:
          profileViewsChange === 0
            ? "No change"
            : `${
                profileViewsChange > 0 ? "+" : ""
              }${profileViewsChange} this week`,
      },
      pitchesSent: {
        value: pitchesTotal,
        change:
          pitchesThisWeek === 0 ? "No change" : `+${pitchesThisWeek} this week`,
      },
      interestedInvestors: {
        value: interestedTotal,
        change:
          interestedThisWeek === 0 ? "No new" : `+${interestedThisWeek} new`,
      },
      responseRate: {
        value: responseRate,
        change: "Auto calculated",
      },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to load founder stats" });
  }
};

export const getInvestorStats = async (req, res) => {
  try {
    const investorId = req.user.userId;

    // Dates
    const now = new Date();
    const thisWeekStart = startOfWeek(now);
    const lastWeekStart = new Date(thisWeekStart);
    lastWeekStart.setDate(lastWeekStart.getDate() - 7);

    // 1️⃣ STARTUPS VIEWED
    const viewedTotal = await Activity.countDocuments({
      role: "investor",
      userId: investorId,
      type: "VIEW",
      targetType: "startup",
    });

    const viewedThisWeek = await Activity.countDocuments({
      role: "investor",
      userId: investorId,
      type: "VIEW",
      targetType: "startup",
      createdAt: { $gte: thisWeekStart },
    });

    const viewedLastWeek = await Activity.countDocuments({
      role: "investor",
      userId: investorId,
      type: "VIEW",
      targetType: "startup",
      createdAt: { $gte: lastWeekStart, $lt: thisWeekStart },
    });

    const viewedChange = viewedThisWeek - viewedLastWeek;

    // 2️⃣ WISHLIST
    const wishlistTotal = await Activity.countDocuments({
      role: "investor",
      userId: investorId,
      type: "WISHLIST",
    });

    const wishlistThisWeek = await Activity.countDocuments({
      role: "investor",
      userId: investorId,
      type: "WISHLIST",
      createdAt: { $gte: thisWeekStart },
    });

    // 3️⃣ CONTACTED (PITCH)
    const contactedTotal = await Activity.countDocuments({
      role: "investor",
      userId: investorId,
      type: "PITCH",
    });

    const contactedThisWeek = await Activity.countDocuments({
      role: "investor",
      userId: investorId,
      type: "PITCH",
      createdAt: { $gte: thisWeekStart },
    });

    res.json({
      profileViews: {
        value: viewedTotal,
        change:
          viewedChange === 0
            ? "No change"
            : `${viewedChange > 0 ? "+" : ""}${viewedChange} this week`,
      },
      startupsViewed: {
        value: viewedTotal,
        change:
          viewedThisWeek === 0 ? "No change" : `+${viewedThisWeek} this week`,
      },
      wishlist: {
        value: wishlistTotal,
        change: wishlistThisWeek === 0 ? "No new" : `+${wishlistThisWeek} new`,
      },
      contacted: {
        value: contactedTotal,
        change:
          contactedThisWeek === 0
            ? "No change"
            : `+${contactedThisWeek} this week`,
      },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to load investor stats" });
  }
};
