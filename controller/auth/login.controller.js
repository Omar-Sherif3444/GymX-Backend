const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const USER = require("../../model/users/users.model.js");

const login = async (req, res, next) => {
    try { 
        const { email: rawEmail, password } = req.body || {};
        const email = typeof rawEmail === "string" ? rawEmail.trim().toLowerCase() : rawEmail;
        
        if (!email || !password) {
            return res.status(400).json({
                status: 400,
                message: "Email and password are required",
                data: null,
            });
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(email)) {
            return res.status(400).json({
                status: 400,
                message: "Invalid email format",
                data: null,
            });
        }

        const check_user = await USER.findOne({ email })
            .select("+password");

        if (!check_user) {
  return res.status(401).json({
    status: 401,
    message: "Incorrect email or password",
    data: null,
  });
}

        const check_pass = await bcrypt.compare(
            password,
            check_user.password
        );

        if (!check_pass) {
            return res.status(401).json({
                status: 401,
                message: "Incorrect email or password",
                data: null,
            });
        }

        if (!check_user.isActive) {
  return res.status(403).json({
    status: 403,
    message: "Account is inactive",
    data: null,
  });
}

        const secret = process.env.SECRET_KEY;

        if (!secret) {
            throw new Error("JWT secret is not configured");
        }

        const token = jwt.sign(
            {
                id: check_user._id,
                rl: check_user.role,
            },
            secret,
            { expiresIn: "1d" }
        );

        // Send response
        return res.status(200).json({
            status: 200,
            message: "Login successful",
            data: {
                user: {
                    id: check_user._id,
                    name: check_user.name,
                    email: check_user.email,
                    role: check_user.role,
                },
                token,
            },
        });

    } catch (e) {
        next(e);
        
    }
};

module.exports = login;
