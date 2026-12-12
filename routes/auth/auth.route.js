const express = require("express");

const register = require("../../controller/auth/register.controller.js");
const login = require("../../controller/auth/login.controller.js");

const authentication = require("../../middleware/authentication.middleware.js");
const authorization = require("../../middleware/authorization.middleware.js");

const router = express.Router();

router.post("/register", register);
router.post("/login", login);

module.exports = router;
