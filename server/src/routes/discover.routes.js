  import express from "express";
  import auth from "../middleware/auth.middleware.js";
  import roleMiddleware from "../middleware/role.middleware.js";
  import {
    discoverStartups,
    discoverInvestors,
  } from "../controllers/discover.controller.js";

  const router = express.Router();

  // Investor → Startups
  router.get(
    "/startups",
    auth,
    roleMiddleware(["investor"]),
    discoverStartups
  );

  // Founder → Investors
  router.get(
    "/investors",
    auth,
    roleMiddleware(["founder"]),
    discoverInvestors
  );

  export default router;
