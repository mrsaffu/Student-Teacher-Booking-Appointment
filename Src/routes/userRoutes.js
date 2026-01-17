import express from "express";
import { protect, authorize } from "../middlewares/authMiddleware.js";
import { searchTeachers } from "../controllers/userController.js";

const router = express.Router();

router.get(
  "/teachers",
  protect,
  authorize("student"),
  searchTeachers
);

export default router;
