import express from "express";
import { protect, authorize } from "../middlewares/authMiddleware.js";
import {
  sendMessage,
  getTeacherMessages
} from "../controllers/messageController.js";

const router = express.Router();

router.post(
  "/",
  protect,
  authorize("student"),
  sendMessage
);

router.get(
  "/teacher",
  protect,
  authorize("teacher"),
  getTeacherMessages
);

export default router;
