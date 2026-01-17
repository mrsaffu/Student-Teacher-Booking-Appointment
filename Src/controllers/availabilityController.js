import Availability from "../models/Availability.js";

export const setAvailability = async (req, res) => {
  try {
    const availability = await Availability.create({
      teacherId: req.user.id,
      date: req.body.date,
      timeSlots: req.body.timeSlots
    });

    res.status(201).json(availability);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
