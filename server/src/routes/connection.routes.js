import express from "express";
import {
  sendConnectionRequest,
  acceptConnection,
  rejectConnection,
  getMyRequests,
  getConnectionStatus,
} from "../controllers/connection.controller.js";
import auth from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/connect", auth, sendConnectionRequest);
router.patch("/connect/:id/accept", auth, acceptConnection);
router.patch("/connect/:id/reject", auth, rejectConnection);
router.get("/connect/requests", auth, getMyRequests);
router.get("/connect/status/:userId", auth, getConnectionStatus);
export default router;
