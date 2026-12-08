const express = require("express");

const {
  createAnnouncement,
  getAnnouncements,
  getAnnouncementById,
  updateAnnouncement,
  deleteAnnouncement,
  publishAnnouncement,
} = require("../controller/announcement.controller.js");

const router = express.Router();

router.post("/", createAnnouncement);
router.get("/", getAnnouncements);
router.get("/:id", getAnnouncementById);
router.patch("/:id", updateAnnouncement);
router.delete("/:id", deleteAnnouncement);
router.patch("/:id/publish", publishAnnouncement);

module.exports = router;
