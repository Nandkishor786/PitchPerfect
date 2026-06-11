import express from "express";
import auth from "../middleware/auth.middleware.js";
import roleMiddleware from "../middleware/role.middleware.js";

import {
  upsertInvestorCard,
  getMyInvestorCard,
  makeInvestorCardPublic,
  makeInvestorCardDraft,
  linkInvestorProfile,
} from "../controllers/investorCard.controller.js";

const router = express.Router();

/* INVESTOR ONLY */
router.use(auth, roleMiddleware(["investor"]));

router.post("/", upsertInvestorCard);
router.get("/me", getMyInvestorCard);

router.patch("/:id/public", makeInvestorCardPublic);
router.patch("/:id/draft", makeInvestorCardDraft);

router.patch("/:id/link-profile", linkInvestorProfile);

export default router;
