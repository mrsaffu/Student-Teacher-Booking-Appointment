import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: String,
    email: { type: String, unique: true },
    password: String,

    role: {
      type: String,
      enum: ["admin", "teacher", "student"],
      default: "student"
    },

    department: String, // for teacher
    subject: String,    // for teacher

    isApproved: {
      type: Boolean,
      default: false     // student approval
    }
  },
  { timestamps: true }
);

export default mongoose.model("User", userSchema);
