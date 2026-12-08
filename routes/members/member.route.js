const express = require("express");
const member_dashboard_data = require("../../controller/members/get_member_dashboard.controller.js");
const member_subscription_data = require("../../controller/members/get_member_subscription.controller.js");
const update_member = require("../../controller/members/edit_member_data.controller.js");

const member_router = express.Router();

// member_router.get("/dashboard", member_dashboard_data);
// member_router.get("/subscription", member_subscription_data);
// member_router.patch("/edit",update_member);
member_router.post;
member_router.delete;

module.exports = member_router;
