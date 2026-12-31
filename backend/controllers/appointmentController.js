const Appointment = require("../models/Appointment");

const createAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.create(req.body);
    return res.status(201).json({ success: true, appointment });
  } catch (error) {
    return res.status(400).json({ success: false, message: error.message });
  }
};

const getAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find()
      .populate("patient", "fullName phone")
      .populate("doctor", "fullName specialization")
      .sort({ appointmentDate: 1 });
    return res.status(200).json({ success: true, appointments });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

const updateAppointmentStatus = async (req, res) => {
  try {
    const appointment = await Appointment.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true, runValidators: true }
    );
    if (!appointment) {
      return res.status(404).json({ success: false, message: "Appointment not found" });
    }
    return res.status(200).json({ success: true, appointment });
  } catch (error) {
    return res.status(400).json({ success: false, message: error.message });
  }
};

module.exports = {
  createAppointment,
  getAppointments,
  updateAppointmentStatus,
};