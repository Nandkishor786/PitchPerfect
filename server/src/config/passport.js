import dotenv from "dotenv";
dotenv.config();

import passport from "passport";
import { Strategy as GoogleStrategy } from "passport-google-oauth20";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import User from "../models/User.js";

passport.use(
  new GoogleStrategy(
    {
      clientID: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      callbackURL: "https://pitchperfect-backend.onrender.com/auth/google/callback",
      passReqToCallback: true,
    },
    async (req, accessToken, refreshToken, profile, done) => {
      try {
        const role = req.query.state || "founder";
        const email = profile.emails?.[0]?.value;

        let user = await User.findOne({ email });

        // 🔥 If user not exist → create
        if (!user) {
          const randomPassword = Math.random().toString(36).slice(-8);
          const hashedPassword = await bcrypt.hash(randomPassword, 10);

          user = await User.create({
            name: profile.displayName,
            email,
            password: hashedPassword, // required field satisfy
            role,
            preferencesCompleted: false,
          });
        }

        const token = jwt.sign(
          {
            userId: user._id,
            role: user.role,
            preferencesCompleted: user.preferencesCompleted,
          },
          process.env.JWT_SECRET,
          { expiresIn: "7d" },
        );

        return done(null, { user, token });
      } catch (error) {
        return done(error, null);
      }
    },
  ),
);

export default passport;
