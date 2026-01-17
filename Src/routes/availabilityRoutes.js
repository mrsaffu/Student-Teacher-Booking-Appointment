import express from "express";
import { protect, authorize } from "../middlewares/authMiddleware.js";
import { setAvailability } from "../controllers/availabilityController.js";

const router = express.Router();

// Teacher sets availability
router.post(
    "/",
    protect,
    authorize("teacher"),
    setAvailability
);

export default router;
