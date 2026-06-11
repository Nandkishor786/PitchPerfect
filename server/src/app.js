import express from "express";
import cors from "cors";
import testRoutes from "./routes/test.routes.js";
import authRoutes from "./routes/auth.routes.js";
import onboardingRoutes from "./routes/onboarding.routes.js";
import startupRoutes from "./routes/startupCard.routes.js";
import startupProfileRoutes from "./routes/startupProfile.routes.js";
import investorProfileRoutes from "./routes/investorProfile.routes.js";
import investorCardRoutes from "./routes/investorCard.routes.js";
import activityRoutes from "./routes/activity.routes.js";
import wishlistRoutes from "./routes/wishlist.routes.js";
import discoverRoutes from "./routes/discover.routes.js";
import usersRoutes from "./routes/users.routes.js";
import passport from "./config/passport.js";
import googleRoutes from "./routes/google.routes.js";
import connectionRoutes from "./routes/connection.routes.js";
import messageRoutes from "./routes/messageRoutes.js";



const app = express();

app.use(express.json());

// (optional but good)
app.use(express.urlencoded({ extended: true }));

// middlewares
const allowedOrigins = [
  "http://localhost:5173",
  "https://pitchperfect-frontend.vercel.app",
];

// app.use(
//   cors({
//     origin: function (origin, callback) {
//       if (!origin) return callback(null, true); // Postman / server-to-server

//       if (allowedOrigins.includes(origin)) {
//         callback(null, true);
//       } else {
//         callback(new Error("Not allowed by CORS"));
//       }
//     },
//     credentials: true,
//     methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"], // PATCH ADDED
//     allowedHeaders: ["Content-Type", "Authorization"],
//   })
// );

app.use(
  cors({
    origin: function (origin, callback) {
      if (!origin) return callback(null, true);

      if (origin === "http://localhost:5173") {
        return callback(null, true);
      }

      if (origin.endsWith(".vercel.app")) {
        return callback(null, true);
      }

      return callback(null, false);
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);

// VERY IMPORTANT: allow preflight
// app.options("*", cors());

// // VERY IMPORTANT: preflight explicitly allow
// app.options("*", cors());

// auth routes
app.use(passport.initialize());
app.use("/auth", googleRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/test", testRoutes);

app.use("/api/onboarding", onboardingRoutes);

app.use("/api/startups", startupRoutes);

app.use("/api/startup-profiles", startupProfileRoutes);

app.use("/api/investor-cards", investorCardRoutes);

app.use("/api/investor-profiles", investorProfileRoutes);

app.use("/api/discover", discoverRoutes);
app.use("/api/wishlist", wishlistRoutes);
app.use("/api/activities", activityRoutes);
app.use("/api/users", usersRoutes);
app.use("/api", connectionRoutes);
app.use("/api/messages", messageRoutes);


// test route
app.get("/", (req, res) => {
  res.send("PitchPerfect API running");
});

export default app;
