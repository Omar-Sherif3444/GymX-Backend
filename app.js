require("dotenv").config();
const express = require("express");
const connectdb = require("./config/db.js");

const auth_router = require("./routes/auth/auth.route.js");

const app = express();

connectdb();

app.use(express.json());

app.get("/", (req, res) => {
  return res.status(200).json({
    status: 200,
    message: "welcome home",
    data: null,
  });
});

app.use("/api/v1/auth", auth_router);

app.use((req, res) => {
  return res.status(404).json({
    status: 404,
    message: "route not found !",
    data: null,
  });
});

module.exports = app;
