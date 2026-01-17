import mongoose from "mongoose";

const appointmentSchema = new mongoose.Schema({
    studentId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    teacherId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    date: String,
    time: String,
    purpose: String,
    status: { type: String, default: "pending" }
});

export default mongoose.model("Appointment", appointmentSchema);
