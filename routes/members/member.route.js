const express = require("express");
const member_dashboard_data = require("../../controller/members/get_member_dashboard.controller.js");
const member_subscription_data = require("../../controller/members/get_member_subscription.controller.js");
const update_member = require("../../controller/members/edit_member_data.controller.js");
const authentication = require("../../middleware/authentication.middleware.js");
const authorization = require("../../middleware/authorization.middleware.js");
const get_single_user = require("../../controller/members/get_single_user.controller.js");
const get_member_pass = require("../../controller/members/get_member_pass.controller.js");
const qr_code = require("../../controller/members/get_member_qr.controller.js");

const member_router = express.Router();

member_router.get(
  "/me",
  authentication,
  authorization("member", "admin"),
  get_single_user,
);
member_router.get(
  "/pass",
  authentication,
  authorization("member", "admin"),
  get_member_pass,
);
member_router.get(
  "/dashboard/:id",
  authentication,
  authorization("member", "admin"),
  member_dashboard_data,
);

// member_router.get("/subscription", member_subscription_data);

member_router.get(
  "/qrcode/id",
  authentication,
  authorization("member"),
  qr_code,
);
member_router.patch(
  "/edit",
  authentication,
  authorization("member", "admin"),
  update_member,
);

module.exports = member_router;
