const mongoose = require("mongoose");
const machines_schema = mongoose.Schema(
  {
    id: {
      type: String || Number,
      required: true,
      unique: true,
    },
    name: { type: String, required: true },
    muscle: { type: [String], required: false },
    bodyType: { type: String, required: false },
    state: { type: String, required: false, default: "working" },
    categories: { type: String, required: false },
    description: { type: String, required: true },
    howToUse: { type: String, required: true },
    safetyTips: { type: String, required: false },
    difficulty: { type: String, required: false },
    image: {
      url: { type: String, required: true },
      id: { type: String, required: true },
    },

    // qrCode: {},
  },
  { timestamps: true },
);

const machines_model = mongoose.model("machine", machines_schema);

module.exports = machines_model;
