const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: [true, "Product name is required"], trim: true },
    description: { type: String, trim: true, default: "" },
    price: { type: Number, required: [true, "Price is required"], min: 0 },
    category: { type: String, trim: true, default: "general" },
    stock: { type: Number, default: 0, min: 0 },
    image: { type: String, default: "" },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Product", productSchema);
