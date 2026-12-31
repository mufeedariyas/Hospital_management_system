const express = require("express");
const router = express.Router();
const {
  createPatient,
  getPatients,
  getPatientById,
  updatePatient,
  deletePatient,
} = require("../controllers/patientController");
const { protect, authorizeRoles } = require("../middleware/authMiddleware");

router.use(protect);

router
  .route("/")
  .get(getPatients)
  .post(authorizeRoles("admin", "receptionist", "doctor"), createPatient);

router
  .route("/:id")
  .get(getPatientById)
  .put(authorizeRoles("admin", "receptionist", "doctor"), updatePatient)
  .delete(authorizeRoles("admin"), deletePatient);

module.exports = router;