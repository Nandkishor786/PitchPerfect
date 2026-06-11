import express from "express";
import authMiddleware from "../middleware/auth.middleware.js";

//just for testing routes
const router = express.Router();

router.get("/protected", authMiddleware, (req, res) => {
  res.json({
    message: "Protected route accessed",
    user: req.user,
  });
});

export default router;
//Middleware test karne ke liye ek protected route