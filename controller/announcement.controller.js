const mongoose = require("mongoose");
const announcement = require("../model/announcement.model.js");
const updatable = ["title", "message", "audience", "publishDate", "expiryDate"];

const expireOld = () => {
  return announcement.updateMany(
    { status: "Published", expiryDate: { $ne: null, $lt: new Date() } },
    { status: "Expired" },
  );
};

const createAnnouncement = async (req, res) => {
  try {
    const { title, message, audience, publishDate, expiryDate, status } =
      req.body;

    if (!title || !message) {
      return res.status(400).json({
        status: 400,
        message: "Title and message are required fields.",
        data: null,
      });
    }

    const start = publishDate ? new Date(publishDate) : new Date();

    if (expiryDate && new Date(expiryDate) < start) {
      return res.status(400).json({
        status: 400,
        message: "Expiry date cannot be earlier than publish date.",
        data: null,
      });
    }

    const newAnnouncement = await announcement.create({
      title,
      message,
      audience,
      publishDate: start,
      expiryDate: expiryDate || null,
      status: status || "Draft",
      //will remove "req.body.publishedBy" later
      publishedBy: req.user?._id || req.body.publishedBy,
    });

    return res.status(201).json({
      status: 201,
      message: "Announcement created successfully.",
      data: newAnnouncement,
    });
  } catch (e) {
    const code = e.name === "ValidationError" ? 400 : 500;
    return res.status(code).json({
      status: code,
      message: e.message,
    });
  }
};

const getAnnouncements = async (req, res) => {
  try {
    await expireOld();

    const { status, audience } = req.query;
    const filter = {};
    if (status) filter.status = status;
    if (audience) filter.audience = audience;

    const announcements = await announcement
      .find(filter)
      .sort({ createdAt: -1 });

    return res.status(200).json({
      status: 200,
      message: "Announcements retrieved successfully.",
      data: announcements,
    });
  } catch (e) {
    return res.status(500).json({
      status: 500,
      message: e.message,
      data: null,
    });

    //add a 400 error?
  }
};

const getAnnouncementById = async (req, res) => {
  try {
    await expireOld();

    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        status: 400,
        message: "Invalid announcement ID",
        data: null,
      });
    }
    await expireOld();
    const announcementById = await announcement.findById(id);

    if (!announcementById) {
      return res.status(404).json({
        status: 404,
        message: "Announcement not found",
        data: null,
      });
    }

    return res.status(200).json({
      status: 200,
      message: "Announcement",
      data: announcementById,
    });
  } catch (e) {
    return res.status(500).json({
      status: 500,
      message: e.message,
      data: null,
    });
  }
};

const updateAnnouncement = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        status: 400,
        message: "Invalid announcement ID",
        data: null,
      });
    }

    const announcementToUpdate = await announcement.findById(id);

    if (!announcementToUpdate) {
      return res.status(404).json({
        status: 404,
        message: "Announcement not found",
        data: null,
      });
    }

    Object.keys(req.body).forEach((key) => {
      if (updatable.includes(key)) {
        announcementToUpdate[key] = req.body[key] === "" ? null : req.body[key];
      }
    });

    if (announcementToUpdate.publishDate == null) {
      announcementToUpdate.publishDate = new Date();
    }

    if (
      announcementToUpdate.expiryDate &&
      announcementToUpdate.expiryDate <= announcementToUpdate.publishDate
    ) {
      return res.status(400).json({
        status: 400,
        message: "Expiry date cannot be earlier than publish date.",
        data: null,
      });
    }

    if (
      announcementToUpdate.status === "Expired" &&
      (!announcementToUpdate.expiryDate ||
        announcementToUpdate.expiryDate > new Date())
    ) {
      announcementToUpdate.status = "Published";
    }

    await announcementToUpdate.save();

    return res.status(200).json({
      status: 200,
      message: "Announcement updated successfully",
      data: announcementToUpdate,
    });
  } catch (e) {
    const code = e.name === "ValidationError" ? 400 : 500;
    return res.status(code).json({
      status: code,
      message: e.message,
    });
  }
};

const deleteAnnouncement = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        status: 400,
        message: "Invalid announcement ID",
        data: null,
      });
    }
    const announcementToDelete = await announcement.findByIdAndDelete(id);

    if (!announcementToDelete) {
      return res.status(404).json({
        status: 404,
        message: "Announcement not found",
        data: null,
      });
    }
    return res.status(200).json({
      status: 200,
      message: "Announcement deleted successfully",
    });
  } catch (e) {
    return res.status(500).json({
      status: 500,
      message: e.message,
      data: null,
    });
  }
};

const publishAnnouncement = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        status: 400,
        message: "Invalid announcement ID",
        data: null,
      });
    }
    const announcementToPublish = await announcement.findById(id);

    if (!announcementToPublish) {
      return res.status(404).json({
        status: 404,
        message: "Announcement not found",
        data: null,
      });
    }

    if (announcementToPublish.status !== "Draft") {
      return res.status(400).json({
        status: 400,
        message: "Only draft announcements can be published",
        data: announcementToPublish,
      });
    }

    if (
      announcementToPublish.expiryDate &&
      announcementToPublish.expiryDate < new Date()
    ) {
      return res.status(400).json({
        status: 400,
        message: "Expiry date has already passed.",
        data: announcementToPublish,
      });
    }

    announcementToPublish.status = "Published";
    announcementToPublish.publishDate = new Date();
    await announcementToPublish.save();

    return res.status(200).json({
      status: 200,
      message: "Announcement published successfully",
      data: announcementToPublish,
    });
  } catch (e) {
    const code = e.name === "ValidationError" ? 400 : 500;
    return res.status(code).json({
      status: code,
      message: e.message,
    });
  }
};

module.exports = {
  createAnnouncement,
  getAnnouncements,
  getAnnouncementById,
  updateAnnouncement,
  deleteAnnouncement,
  publishAnnouncement,
};
