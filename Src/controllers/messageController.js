import Message from "../models/Message.js";

// STUDENT: send message
export const sendMessage = async (req, res) => {
  const message = await Message.create({
    senderId: req.user.id,
    receiverId: req.body.teacherId,
    content: req.body.content,
    appointmentId: req.body.appointmentId
  });

  res.json(message);
};

// TEACHER: view messages
export const getTeacherMessages = async (req, res) => {
  const messages = await Message.find({
    receiverId: req.user.id
  }).populate("senderId", "name email");

  res.json(messages);
};
