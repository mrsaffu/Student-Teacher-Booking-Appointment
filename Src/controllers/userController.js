import User from "../models/User.js";

export const searchTeachers = async (req, res) => {
    const query = { role: "teacher" };

    if (req.query.department) query.department = req.query.department;
    if (req.query.subject) query.subject = req.query.subject;

    const teachers = await User.find(query).select("-password");
    res.json(teachers);
};
