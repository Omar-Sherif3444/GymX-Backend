const express = require("express");
const {
  createStaff,
  getAllStaff,
  getStaffById,
  updateStaff,
  deleteStaff,
  toggleStaffStatus,
} = require("../controller/staff.controller.js");

const router = express.Router();

router.post("/", createStaff);
router.get("/", getAllStaff);
router.get("/:id", getStaffById);
router.patch("/:id", updateStaff);
router.delete("/:id", deleteStaff);
router.patch("/:id/toggle-status", toggleStaffStatus);

module.exports = router;
