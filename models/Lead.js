const mongoose = require("mongoose");

const leadSchema = new mongoose.Schema(
  {
    name: { type: String, required: [true, "Lead name is required"], trim: true },
    phone: { type: String, required: [true, "Phone is required"], trim: true },
    email: { type: String, trim: true, lowercase: true },
    source: {
      type: String,
      enum: ["website", "social", "walk-in", "referral", "other"],
      default: "other",
    },
    interestedIn: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
    notes: { type: String, default: "" },
    status: {
      type: String,
      enum: ["new", "contacted", "interested", "converted", "lost"],
      default: "new",
    },
    // الموظف المسؤول عن الـ lead (غيّر "User" لاسم موديل الموظفين لما يترفع)
    assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Lead", leadSchema);
