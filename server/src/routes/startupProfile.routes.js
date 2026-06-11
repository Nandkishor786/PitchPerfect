import express from "express";
import auth from "../middleware/auth.middleware.js";
import roleMiddleware from "../middleware/role.middleware.js";
import {
  saveStartupProfile,
  getMyStartupProfile,
  getStartupProfileByFounder,
  getStartupProfileByStartupId,
} from "../controllers/startupProfile.controller.js";

const router = express.Router();

/* Founder */
router.post("/", auth, roleMiddleware(["founder"]), saveStartupProfile);

router.get("/me", auth, roleMiddleware(["founder"]), getMyStartupProfile);

/* Investor / Card based profile view */
router.get("/by-startup/:startupId", auth, getStartupProfileByStartupId);

/* Direct founderId access (admin / internal / future use) */
router.get("/:founderId", auth, getStartupProfileByFounder);

export default router;
