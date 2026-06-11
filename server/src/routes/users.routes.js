import express from "express";
import { getUsersCount } from "../controllers/users.controller.js";

const router = express.Router();

router.get("/count", getUsersCount);
router.get("/", (req, res) => {
  res.send("USERS ROUTER BASE WORKING");
});

export default router;
