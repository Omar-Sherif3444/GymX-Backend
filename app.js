require("dotenv").config();
const express = require("express");
const connectdb = require("./config/db.js");
const attendance = require("./routes/attendance.routes.js");
const staff = require("./routes/staff.routes.js");
const announcement = require("./routes/announcement.routes.js");
const machines_router = require("./routes/machines/machine.route.js");

const app = express();

app.use(express.json());

app.use(async (req, res, next) => {
  await connectdb();
  next();
});

app.get("/", (req, res) => {
  return res.status(200).json({
    status: 200,
    message: "welcome home",
    data: null,
  });
});

app.use("/api/machines", machines_router);

app.use("/api/attendance", attendance);
app.use("/api/staff", staff);
app.use("/api/announcement", announcement);

app.use((req, res) => {
  return res.status(404).json({
    status: 404,
    message: "route not found !",
    data: null,
  });
});

module.exports = app;
