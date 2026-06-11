import express from "express";
import auth from "../middleware/auth.middleware.js";
import {
  logActivity,
  getInvestorActivityFeed,
  getFounderActivityFeed,
  getFounderStats,
  getInvestorStats,
} from "../controllers/activity.controller.js";

const router = express.Router();

router.use(auth);
router.post("/", logActivity);
router.get("/investor/feed", auth, getInvestorActivityFeed);
router.get("/founder/feed", auth, getFounderActivityFeed);
router.get("/founder/stats", auth, getFounderStats);
router.get("/investor/stats", auth, getInvestorStats);


export default router;
