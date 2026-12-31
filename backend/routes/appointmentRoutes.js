const express = require("express");
const router = express.Router();
const {
  createAppointment,
  getAppointments,
  updateAppointmentStatus,
} = require("../controllers/appointmentController");
const { protect, authorizeRoles } = require("../middleware/authMiddleware");

router.use(protect);
router.route("/").get(getAppointments).post(createAppointment);
router.patch(
  "/:id/status",
  authorizeRoles("admin", "doctor", "receptionist"),
  updateAppointmentStatus
);

module.exports = router;