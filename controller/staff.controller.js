const mongoose = require("mongoose");
const StaffProfile = require("../model/staffProfile.model.js");
const upload_staff_photo = require("../services/upload_staff_photo.service.js");

const createStaff = async (req, res) => {
  try {
    const { name, email, phone } = req.body;

    if (!name || !email) {
      return res.status(401).json({
        status: 401,
        message: "all fields required",
        data: null,
      });
    }

    if (req.file) {
      staffImage = await upload_staff_photo(req.file.buffer);
    }

    const staff = await StaffProfile.create({
      name,
      email,
      phone,
      photo: {
        url: staffImage.url,
        id: staffImage.id,
      },
    });
    return res.status(201).json({
      status: 201,
      message: "staff created",
      data: staff,
    });
  } catch (e) {
    if (e.code === 11000) {
      return res.status(400).json({
        status: 400,
        message: "email already exists",
      });
    }
    if (e.name === "ValidationError") {
      return res.status(400).json({
        status: 400,
        message: e.message,
      });
    }
    return res.status(500).json({
      status: 500,
      message: e.message,
    });
  }
};

const getAllStaff = async (req, res) => {
  try {
    const staff = await StaffProfile.find().sort({
      createdAt: -1,
    });

    return res.status(200).json({
      status: 200,
      message: "all staff",
      data: staff,
    });
  } catch (e) {
    return res.status(500).json({
      status: 500,
      message: e.message,
      data: null,
    });
  }
};

const getStaffById = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        status: 400,
        message: "invalid id",
      });
    }
    const staff = await StaffProfile.findById(req.params.id);
    if (!staff) {
      return res.status(404).json({
        status: 404,
        message: "staff not found",
      });
    }
    return res.status(200).json({
      status: 200,
      message: "staff found",
      data: staff,
    });
  } catch (e) {
    return res.status(500).json({
      status: 500,
      message: e.message,
    });
  }
};
const updateStaff = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        status: 400,
        message: "invalid id",
      });
    }
    const updates = { ...req.body };
    if (req.file && (await StaffProfile.exists({ _id: req.params.id }))) {
      updates.photo = await upload_staff_photo(req.file.buffer);
    }
    const staff = await StaffProfile.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    });
    if (!staff) {
      return res.status(404).json({
        status: 404,
        message: "staff not found",
      });
    }
    return res.status(200).json({
      status: 200,
      message: "staff updated",
      data: staff,
    });
  } catch (e) {
    if (e.code === 11000) {
      return res.status(400).json({
        status: 400,
        message: "email already exists",
      });
    }
    if (e.name === "ValidationError") {
      return res.status(400).json({
        status: 400,
        message: e.message,
      });
    }
    return res.status(500).json({
      status: 500,
      message: e.message,
    });
  }
};
const deleteStaff = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        status: 400,
        message: "invalid id",
      });
    }
    const staff = await StaffProfile.findByIdAndDelete(req.params.id);
    if (!staff) {
      return res.status(404).json({
        status: 404,
        message: "staff not found",
      });
    }
    return res.status(200).json({
      status: 200,
      message: "staff deleted",
      data: staff,
    });
  } catch (e) {
    return res.status(500).json({
      status: 500,
      message: e.message,
    });
  }
};
const toggleStaffStatus = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        status: 400,
        message: "invalid id",
      });
    }
    const staff = await StaffProfile.findById(req.params.id);
    if (!staff) {
      return res.status(404).json({
        status: 404,
        message: "staff not found",
      });
    }

    staff.isActive = !staff.isActive;

    await staff.save();

    return res.status(200).json({
      status: 200,
      message: `staff is now ${staff.isActive ? "active" : "inactive"}`,
      data: staff,
    });
  } catch (e) {
    return res.status(500).json({
      status: 500,
      message: e.message,
    });
  }
};

module.exports = {
  createStaff,
  getAllStaff,
  getStaffById,
  updateStaff,
  deleteStaff,
  toggleStaffStatus,
};
