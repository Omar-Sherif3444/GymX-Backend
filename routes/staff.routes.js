const express = require("express");
const {
  createStaff,
  getAllStaff,
  getStaffById,
  updateStaff,
  deleteStaff,
  toggleStaffStatus,
} = require("../controller/staff.controller.js");
const upload = require("../middleware/multer.middleware.js");

const router = express.Router();

router.post("/", upload.single("photo"), createStaff);
router.get("/", getAllStaff);
router.get("/:id", getStaffById);
router.patch("/:id", upload.single("photo"), updateStaff);
router.delete("/:id", deleteStaff);
router.patch("/:id/toggle-status", toggleStaffStatus);

module.exports = router;
