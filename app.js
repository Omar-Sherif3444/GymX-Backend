const express = require("express");
const cors = require("cors");
const connectdb = require("./config/db.js");
const attendance = require("./routes/attendance.routes.js");
const staff = require("./routes/staff.routes.js");
const announcement = require("./routes/announcement.routes.js");
const machines_router = require("./routes/machines/machine.route.js");
const member_router = require("./routes/members/member.route.js");
const admin_member_router = require("./routes/members/admin_member.route.js");
const lead_router = require("./routes/leadRoutes.js");
const product_router = require("./routes/productRoutes.js");
const reports_router = require("./routes/reports.routes.js");
const adminDashboard = require("./routes/adminDashboard.routes.js");
const error = require("./middleware/error.middleware.js");

require("dotenv").config();

const auth_router = require("./routes/auth/auth.route.js");
const authentication = require("./middleware/authentication.middleware.js");
const authorization = require("./middleware/authorization.middleware.js");

const app = express();

const allowed_frontedn_origins = [
  "http://localhost:5173",
  "https://gym-x-kappa.vercel.app",
];

app.use(
  cors({
    origin: (front_origin, next) => {
      if (!front_origin || allowed_frontedn_origins.includes(front_origin)) {
        return next(null, true);
      }

      return next(new Error("blocked origin"));
    },
  }),
);

app.use(express.json());

app.use(async (req, res, next) => {
  try {
    await connectdb();
    next();
  } catch (error) {
    res.status(503).json({
      message: "database connection failed",
    });
  }
});

app.get("/", (req, res) => {
  return res.status(200).json({
    status: 200,
    message: "welcome home",
    data: null,
  });
});

app.use("/api/machines", machines_router);
app.use("/api/member", member_router);
app.use("/api/members", admin_member_router);

app.use("/api/attendance", attendance);
app.use("/api/staff", staff);
app.use("/api/announcements", announcement);
app.use("/api/leads", lead_router);
app.use("/api/products", product_router);
app.use("/api/reports", reports_router);
app.use("/api/admin", authentication, authorization("admin"), adminDashboard);

app.use("/api/v1/auth", auth_router);

app.use((req, res) => {
  return res.status(404).json({
    status: 404,
    message: "route not found !",
    data: null,
  });
});
app.use(error);

module.exports = app;
