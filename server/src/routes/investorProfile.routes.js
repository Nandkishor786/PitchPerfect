import express from "express";
import auth from "../middleware/auth.middleware.js";
import roleMiddleware from "../middleware/role.middleware.js";
import {
  saveInvestorProfile,
  getMyInvestorProfile,
  getInvestorProfileByInvestor,
  getInvestorProfileByCardId,
} from "../controllers/investorProfile.controller.js";

const router = express.Router();

/* INVESTOR ONLY */

router.post("/", auth, roleMiddleware(["investor"]), saveInvestorProfile);
router.get("/me", auth, roleMiddleware(["investor"]), getMyInvestorProfile);

/* FOUNDER → INVESTOR CARD → PROFILE (MORE SPECIFIC FIRST) */
router.get("/by-card/:cardId", auth, getInvestorProfileByCardId);

/* PUBLIC / DIRECT (GENERIC LAST) */
router.get("/:investorId", auth, getInvestorProfileByInvestor);

export default router;
