import express from "express";
import passport from "../config/passport.js";

const router = express.Router();

router.get("/google", (req, res, next) => {
  const role = req.query.role || "founder";
  passport.authenticate("google", {
    scope: ["profile", "email"],
    state: role, // 🔥 role temporarily store
  })(req, res, next);
});

router.get(
  "/google/callback",
  passport.authenticate("google", { session: false }),
  (req, res) => {
    const { token, user } = req.user;

   res.redirect(
  `https://pitchperfect-frontend.vercel.app/oauth-success?token=${token}&id=${user._id}&name=${encodeURIComponent(user.name)}&email=${user.email}&role=${user.role}&preferencesCompleted=${user.preferencesCompleted}`
);
  },
);

export default router;
