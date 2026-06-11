import express from "express";
import authMiddleware from "../middleware/auth.middleware.js";
import roleMiddleware from "../middleware/role.middleware.js";
import {
  saveFounderPreferences,
  saveInvestorPreferences,
  getFounderPreferences,
  getInvestorPreferences,
  updateFounderPreferences,
  updateInvestorPreferences,
} from "../controllers/onboarding.controller.js";

const router = express.Router();

/* ===== Founder onboarding ===== */
router.post(
  "/founder",
  authMiddleware,
  roleMiddleware(["founder"]),
  saveFounderPreferences,
);

/* ===== Investor onboarding ===== */
router.post(
  "/investor",
  authMiddleware,
  roleMiddleware(["investor"]),
  saveInvestorPreferences,
);

/* ===== GET FOUNDER PREFERENCES ===== */
router.get(
  "/founder",
  authMiddleware,
  roleMiddleware(["founder"]),
  getFounderPreferences,
);
router.put(
  "/founder",
  authMiddleware,
  roleMiddleware(["founder"]),
  updateFounderPreferences,
);

/* ===== GET INVESTOR PREFERENCES ===== */
router.get(
  "/investor",
  authMiddleware,
  roleMiddleware(["investor"]),
  getInvestorPreferences,
);
router.put(
  "/investor",
  authMiddleware,
  roleMiddleware(["investor"]),
  updateInvestorPreferences
);
export default router;
