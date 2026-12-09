const express = require("express");
const { manualCheckIn, checkOut, getAttendanceHistory } = require("../controller/attendance.controller.js");

const router = express.Router();

router.post("/check-in", manualCheckIn);
router.post("/check-out", checkOut);
router.get("/", getAttendanceHistory);

module.exports = router;
