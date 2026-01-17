import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./Src/config/db.js";
import authRoutes from "./Src/routes/authRoutes.js";
import adminRoutes from "./Src/routes/adminRoutes.js";
import appointmentRoutes from "./Src/routes/appointmentRoutes.js";
import userRoutes from "./Src/routes/userRoutes.js";
import messageRoutes from "./Src/routes/messageRoutes.js";
import availabilityRoutes from "./Src/routes/availabilityRoutes.js";

dotenv.config();
connectDB();

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/appointments", appointmentRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/users", userRoutes);
app.use("/api/messages", messageRoutes);
app.use("/api/availability", availabilityRoutes);

app.get('/', (req, res) => {
  res.send("Student Teacter Application running fine");
})

app.listen(process.env.PORT, () =>
  console.log("Server running on port", process.env.PORT)
);
