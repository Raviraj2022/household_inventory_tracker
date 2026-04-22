// routes/householdRoutes.js
import express from "express";
import {
  createHouseHold,
  getHouseholdMembers,
  joinHousehold,
  leaveHousehold,
  
} from "../controllers/household.controller";

import { protect } from "../middleware/auth.middleware";

const router = express.Router();

router.post("/create", protect, createHouseHold);
router.post("/join", protect, joinHousehold);
router.get("/members", protect, getHouseholdMembers);
router.post("/leave", protect, leaveHousehold);

export default router;