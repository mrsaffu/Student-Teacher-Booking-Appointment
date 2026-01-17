import express from "express";
import { protect, authorize } from "../middlewares/authMiddleware.js";
import {
  bookAppointment,
  approveAppointment,
  cancelAppointment,
  getStudentAppointments,
  getTeacherAppointments
} from "../controllers/appointmentController.js";

const router = express.Router();

/* Student books appointment */
router.post(
  "/",
  protect,
  authorize("student"),
  bookAppointment
);

/* Teacher approves appointment */
router.put(
  "/:id",
  protect,
  authorize("teacher"),
  approveAppointment
);

/* Student views own appointments */
router.get(
  "/student",
  protect,
  authorize("student"),
  getStudentAppointments
);

/* Teacher views own appointments */
router.get(
  "/teacher",
  protect,
  authorize("teacher"),
  getTeacherAppointments
);

/* Teacher cancels appointment */
router.put(
  "/:id/cancel",
  protect,
  authorize("teacher"),
  cancelAppointment
);

export default router;
