import express from "express";
import auth from "../middleware/auth.middleware.js";
import { toggleWishlist, getMyWishlist } from "../controllers/wishlist.controller.js";

const router = express.Router();

router.use(auth);

router.post("/toggle", toggleWishlist);
router.get("/me", getMyWishlist);

export default router;
