
const bcrypt = require("bcryptjs");
const USER = require("../../model/users/users.model.js");

const register = async (req, res) => {
  try {
    const { name, email, password } = req.body || {};

    if (!name || !email || !password) {
      return res.status(400).json({
        status: 400,
        message: "All fields are required",
        data: null,
      });
    }

    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      typeof password !== "string"
    ) {
      return res.status(400).json({
        status: 400,
        message: "Invalid input data",
        data: null,
      });
    }

    const cleanName = name.trim();
    const normalizedEmail = email.trim().toLowerCase();

    if (!cleanName || !normalizedEmail) {
      return res.status(400).json({
        status: 400,
        message: "Name and email cannot be empty",
        data: null,
      });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(normalizedEmail)) {
      return res.status(400).json({
        status: 400,
        message: "Invalid email format",
        data: null,
      });
    }

    if (password.length < 8) {
      return res.status(400).json({
        status: 400,
        message: "Password must be at least 8 characters long",
        data: null,
      });
    }

    const check_user = await USER.findOne({
      email: normalizedEmail,
    });

    if (check_user) {
      return res.status(409).json({
        status: 409,
        message: "User already exists",
        data: null,
      });
    }

    const hashed_password = await bcrypt.hash(password, 10);

    await USER.create({
      name: cleanName,
      email: normalizedEmail,
      password: hashed_password,
    });

    // 10. Send success response
    return res.status(201).json({
      status: 201,
      message: "User registered successfully",
      data: null,
    });

  } catch (error) {

    // Handle duplicate email error
    if (error.code === 11000) {
      return res.status(409).json({
        status: 409,
        message: "Email already exists",
        data: null,
      });
    }

    // Handle Mongoose validation errors
    if (error.name === "ValidationError") {
      return res.status(400).json({
        status: 400,
        message: error.message,
        data: null,
      });
    }

    // Handle unexpected errors
    console.error("Register Error:", error);

    return res.status(500).json({
      status: 500,
      message: "Internal server error",
      data: null,
    });
  }
};

module.exports = register;
