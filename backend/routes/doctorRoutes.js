const express = require("express");
const router = express.Router();
const {
  createDoctor,
  getDoctors,
  updateDoctor,
  deleteDoctor,
} = require("../controllers/doctorController");
const { protect, authorizeRoles } = require("../middleware/authMiddleware");

router.get("/", getDoctors);

router.use(protect);
router.post("/", authorizeRoles("admin"), createDoctor);
router.put("/:id", authorizeRoles("admin"), updateDoctor);
router.delete("/:id", authorizeRoles("admin"), deleteDoctor);

module.exports = router;