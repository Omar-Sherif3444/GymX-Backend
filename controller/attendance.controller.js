const mongoose = require("mongoose");
const Attendance = require("../model/attendance.model.js");

const manualCheckIn = async (req, res) => {
  try {
    const { memberId, method } = req.body;

    if (!mongoose.isValidObjectId(memberId)) {
      return res.status(400).json({
        status: 400,
        message: "valid memberId is required",
      });
    }
    const inAlready = await Attendance.findOne({
      member: memberId,
      checkOutTime: null,
    });

    if (inAlready) {
      return res.status(400).json({
        status: 400,
        message: "member is already checked in",
        data: inAlready,
      });
    }
    const record = await Attendance.create({
      member: memberId,
      method,
    });
    return res.status(201).json({
      status: 201,
      message: "checked in",
      data: record,
    });
  } catch (e) {
    return res.status(500).json({
      status: 500,
      message: e.message,
    });
  }
};
const checkOut = async (req, res) => {
  try {
    const { memberId } = req.body;
    if (!mongoose.isValidObjectId(memberId)) {
      return res.status(400).json({
        status: 400,
        message: "valid memberId is required",
      });
    }
    const record = await Attendance.findOneAndUpdate(
      {
        member: memberId,
        checkOutTime: null,
      },
      {
        checkOutTime: new Date(),
      },
      {
        new: true,
      },
    );
    if (!record) {
      return res.status(404).json({
        status: 404,
        message: "member is not checked in",
      });
    }
    return res.status(200).json({
      status: 200,
      message: "checked out",
      data: record,
    });
  } catch (e) {
    return res.status(500).json({
      status: 500,
      message: e.message,
    });
  }
};
const getAttendanceHistory = async (req, res) => {
  try {
    const { memberId, from, to } = req.query;
    const filter = {};
    if (memberId) {
      if (!mongoose.isValidObjectId(memberId)) {
        return res.status(400).json({
          status: 400,
          message: "invalid memberId",
        });
      }
      filter.member = memberId;
    }
    if (from || to) {
      filter.checkInTime = {};
      if (from) filter.checkInTime.$gte = new Date(from);
      if (to) filter.checkInTime.$lte = new Date(to);
    }
    const records = await Attendance.find(filter).sort({
      checkInTime: -1,
    });
    return res.status(200).json({
      status: 200,
      message: "attendance history",
      data: records,
    });
  } catch (e) {
    return res.status(500).json({
      status: 500,
      message: e.message,
    });
  }
};

module.exports = {
  manualCheckIn,
  checkOut,
  getAttendanceHistory,
};
