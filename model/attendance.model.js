const mongoose = require("mongoose");

const attendanceSchema = new mongoose.Schema(
  {
    member: { type: mongoose.Schema.Types.ObjectId, ref: "Member", required: true },
    checkInTime: { type: Date, default: Date.now },
    checkOutTime: { type: Date, default: null },
    method: { type: String, enum: ["manual", "qr"], default: "manual" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Attendance", attendanceSchema);
