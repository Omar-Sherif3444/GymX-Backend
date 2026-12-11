const express = require("express");

const authentication = require("../middleware/authentication.middleware.js");
const authorization = require("../middleware/authorization.middleware.js");

const {
  getAttendanceReport,
} = require("../controller/reports/attendanceReport.controller.js");
const {
  getRevenueReport,
} = require("../controller/reports/revenueReports.controller.js");
const {
  getLeadsReport,
} = require("../controller/reports/leadsReports.controller.js");
const {
  getMembershipReport,
} = require("../controller/reports/membershipReport.controller.js");
const {
  getReportsDetails,
} = require("../controller/reports/reportsDetails.controller.js");

const router = express.Router();
router.use(authentication, authorization("admin"));

router.get("/attendance", getAttendanceReport);
router.get("/revenue", getRevenueReport);
router.get("/leads", getLeadsReport);
router.get("/membership", getMembershipReport);
router.get("/details", getReportsDetails);
module.exports = router;
