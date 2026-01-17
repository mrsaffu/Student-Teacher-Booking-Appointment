import Appointment from "../models/Appointment.js";

export const bookAppointment = async (req, res) => {
  const appointment = await Appointment.create({
    studentId: req.user.id,
    ...req.body
  });
  res.json(appointment);
};

export const approveAppointment = async (req, res) => {
  const appointment = await Appointment.findByIdAndUpdate(
    req.params.id,
    { status: "approved" },
    { new: true }
  );
  res.json(appointment);
};



//! STUDENT: view own appointments
export const getStudentAppointments = async (req, res) => {
  const appointments = await Appointment.find({
    studentId: req.user.id
  }).populate("teacherId", "name subject department");

  res.json(appointments);
};

//! TEACHER: view own appointments
export const getTeacherAppointments = async (req, res) => {
  const appointments = await Appointment.find({
    teacherId: req.user.id
  }).populate("studentId", "name email");

  res.json(appointments);
};

//! Teacher Cancile oppoinment
export const cancelAppointment = async (req, res) => {
  const appointment = await Appointment.findByIdAndUpdate(
    req.params.id,
    { status: "cancelled" },
    { new: true }
  );

  res.json(appointment);
};