const express = require("express");

const {
  getAdminDashboard,
} = require("../controller/adminDashboard.controller.js");
const authentication = require("../middleware/authentication.middleware.js");
const authorization = require("../middleware/authorization.middleware.js");

const router = express.Router();

router.get("/", authentication, authorization("admin"), getAdminDashboard);

module.exports = router;
