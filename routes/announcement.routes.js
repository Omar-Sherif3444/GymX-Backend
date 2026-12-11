const express = require("express");

const {
  createAnnouncement,
  getAnnouncements,
  getAnnouncementById,
  updateAnnouncement,
  deleteAnnouncement,
  publishAnnouncement,
} = require("../controller/announcement.controller.js");

const authentication = require("../middleware/authentication.middleware.js");
const authorization = require("../middleware/authorization.middleware.js");

const router = express.Router();
const admin = [authentication, authorization("admin")];

router.post("/", admin, createAnnouncement);
router.get("/", getAnnouncements);
router.get("/:id", getAnnouncementById);
router.patch("/:id", admin, updateAnnouncement);
router.delete("/:id", admin, deleteAnnouncement);
router.patch("/:id/publish", admin, publishAnnouncement);

module.exports = router;
