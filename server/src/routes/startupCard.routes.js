import express from "express";
import auth from "../middleware/auth.middleware.js";
import roleMiddleware from "../middleware/role.middleware.js";

import {
  upsertStartupCard,
  getMyStartupCard,
  makeStartupPublic,
  makeStartupDraft,
  linkStartupProfile,
} from "../controllers/startupCard.controller.js";

const router = express.Router();

// ALL founder-only routes (ONCE)
router.use(auth, roleMiddleware(["founder"]));

router.post("/", upsertStartupCard); // create / update
router.get("/me", getMyStartupCard); // load my card
router.patch("/:id/public", makeStartupPublic);
router.patch("/:id/draft", makeStartupDraft);
router.patch("/:id/link-profile", linkStartupProfile);

export default router;
