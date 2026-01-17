import express from "express";
import { protect, authorize } from "../middlewares/authMiddleware.js";
import bcrypt from "bcryptjs";
import User from "../models/User.js";
import Appointment from "../models/Appointment.js";

const router = express.Router();

/*  1. Get all users */
router.get(
    "/users",
    protect,
    authorize("admin"),
    async (req, res) => {
        const users = await User.find().select("-password");
        res.json(users);
    }
);

/*  2. Get all appointments */
router.get(
    "/appointments",
    protect,
    authorize("admin"),
    async (req, res) => {
        const appointments = await Appointment.find()
            .populate("studentId", "name email")
            .populate("teacherId", "name email");
        res.json(appointments);
    }
);

/*  3. Add Teacher */
router.post(
    "/add-teacher",
    protect,
    authorize("admin"),
    async (req, res) => {
        const { name, email, password, department, subject } = req.body;

        const hashed = await bcrypt.hash(password, 10);

        const teacher = await User.create({
            name,
            email,
            password: hashed,
            role: "teacher",
            department,
            subject,
            isApproved: true
        });

        res.status(201).json(teacher);
    }
);

//! update teacher
router.put(
    "/update-teacher/:id",
    protect,
    authorize("admin"),
    async (req, res) => {
        const teacher = await User.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        res.json(teacher);
    }
);

//! Delete Teacher 
router.delete(
    "/delete-teacher/:id",
    protect,
    authorize("admin"),
    async (req, res) => {
        await User.findByIdAndDelete(req.params.id);
        res.json({ message: "Teacher deleted successfully" });
    }
);

//! GET ALL PENDING STUDENTS

router.get(
    "/pending-students",
    protect,
    authorize("admin"),
    async (req, res) => {
        const students = await User.find({
            role: "student",
            isApproved: false
        }).select("-password");

        res.json(students);
    }
);

//! APPROVE STUDENT REGISTRATION

router.put(
    "/approve-student/:id",
    protect,
    authorize("admin"),
    async (req, res) => {
        const student = await User.findByIdAndUpdate(
            req.params.id,
            { isApproved: true },
            { new: true }
        );

        res.json({
            message: "Student approved successfully",
            student
        });
    }
);


export default router;
