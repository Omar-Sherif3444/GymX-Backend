const mongoose = require("mongoose");

const staffProfileSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    name: { type: String, required: true, trim: true },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    phone: { type: String, trim: true },
    role: { type: String, default: "trainer" },
    salary: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },
    photo: {
      url: { type: String, default: "" },
      id: { type: String, default: "" },
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("StaffProfile", staffProfileSchema);
