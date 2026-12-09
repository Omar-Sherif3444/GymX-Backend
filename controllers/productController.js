const mongoose = require("mongoose");
const Product = require("../models/Product");

const isValidId = (id) => mongoose.Types.ObjectId.isValid(id);
const send = (res, status, message, data = null) =>
  res.status(status).json({ status, message, data });

// POST /api/products
exports.createProduct = async (req, res) => {
  try {
    const product = await Product.create(req.body);
    return send(res, 201, "product created successfully", product);
  } catch (err) {
    return send(res, 400, err.message);
  }
};

// GET /api/products
exports.getAllProducts = async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    return send(res, 200, "products fetched successfully", products);
  } catch (err) {
    return send(res, 500, err.message);
  }
};

// GET /api/products/:id
exports.getProductById = async (req, res) => {
  try {
    if (!isValidId(req.params.id)) return send(res, 400, "invalid product id");

    const product = await Product.findById(req.params.id);
    if (!product) return send(res, 404, "product not found");

    return send(res, 200, "product fetched successfully", product);
  } catch (err) {
    return send(res, 500, err.message);
  }
};

// PUT /api/products/:id
exports.updateProduct = async (req, res) => {
  try {
    if (!isValidId(req.params.id)) return send(res, 400, "invalid product id");

    const product = await Product.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!product) return send(res, 404, "product not found");

    return send(res, 200, "product updated successfully", product);
  } catch (err) {
    return send(res, 400, err.message);
  }
};

// DELETE /api/products/:id
exports.deleteProduct = async (req, res) => {
  try {
    if (!isValidId(req.params.id)) return send(res, 400, "invalid product id");

    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) return send(res, 404, "product not found");

    return send(res, 200, "product deleted successfully");
  } catch (err) {
    return send(res, 500, err.message);
  }
};
