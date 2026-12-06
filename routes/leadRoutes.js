const express = require("express");
const router = express.Router();
const {
  createLead,
  getAllLeads,
  getLeadById,
  updateLead,
  deleteLead,
  updateLeadStatus,
  assignLeadToStaff,
} = require("../controllers/leadController");

router.route("/").post(createLead).get(getAllLeads);
router.route("/:id").get(getLeadById).put(updateLead).delete(deleteLead);
router.patch("/:id/status", updateLeadStatus);
router.patch("/:id/assign", assignLeadToStaff);

module.exports = router;
