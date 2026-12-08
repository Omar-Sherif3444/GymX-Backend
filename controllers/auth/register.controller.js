
const bcrypt = require("bcryptjs");
const USER = require("../../models/user.model");

const register = async (req, res) => {
  try {
    // 1. Receive data from frontend
    const { name, email, password } = req.body || {};

    // 2. Validate required fields
    if (!name || !email || !password) {
      return res.status(400).json({
        status: 400,
        message: "All fields are required",
        data: null,
      });
    }

    // 3. Validate data types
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

    // 4. Validate empty spaces
    if (!cleanName || !normalizedEmail) {
      return res.status(400).json({
        status: 400,
        message: "Name and email cannot be empty",
        data: null,
      });
    }

    // 5. Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(normalizedEmail)) {
      return res.status(400).json({
        status: 400,
        message: "Invalid email format",
        data: null,
      });
    }

    // 6. Validate password length
    if (password.length < 8) {
      return res.status(400).json({
        status: 400,
        message: "Password must be at least 8 characters long",
        data: null,
      });
    }

    // 7. Check if user already exists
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

    // 8. Hash password
    const hashed_password = await bcrypt.hash(password, 10);

    // 9. Create new user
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
