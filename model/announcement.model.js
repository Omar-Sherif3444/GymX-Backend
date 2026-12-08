const mongoose = require("mongoose");

const announcementSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    message: { type: String, required: true },
    audience: {
      type: String,
      enum: ["All members", "Premium plan", "Staff"],
      default: "All members",
    },
    publishDate: { type: Date, default: Date.now },
    expiryDate: { type: Date, default: null },
    status: {
      type: String,
      enum: ["Published", "Draft", "Expired"],
      default: "Draft",
    },
    publishedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "admin",
      required: true,
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Announcement", announcementSchema);
