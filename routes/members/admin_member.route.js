const express = require("express");
const createMember = require("../../controller/members/create_member.controller.js");
const getAllMembers = require("../../controller/members/get_all_members.controller.js");
const getMemberById = require("../../controller/members/get_member_by_id.controller.js");
const updateMember = require("../../controller/members/update_member.controller.js");
const getMemberDetails = require("../../controller/members/get_member_details.controller.js");
const createMembership = require("../../controller/members/create_membership.controller.js");
const renewMembership = require("../../controller/members/renew_membership.controller.js");
const freezeMembership = require("../../controller/members/freeze_membership.controller.js");
const unfreezeMembership = require("../../controller/members/unfreeze_membership.controller.js");
const changeMembershipPlan = require("../../controller/members/change_membership_plan.controller.js");
const getMembershipHistory = require("../../controller/members/get_membership_history.controller.js");
const upload = require("../../middleware/multer.middleware.js");
const authentication = require("../../middleware/authentication.middleware.js");
const authorization = require("../../middleware/authorization.middleware.js");

// راوتس إدارة الأعضاء من لوحة الأدمن (متركبة في app.js على /api/members)
const admin_member_router = express.Router();
    
admin_member_router.use(authentication);
admin_member_router.use(authorization(["admin"]));

admin_member_router.get("/", getAllMembers);
admin_member_router.post("/", upload.single("photo"), createMember);
admin_member_router.get("/:id", getMemberById);
admin_member_router.patch("/:id", updateMember);
admin_member_router.get("/:id/details", getMemberDetails);

admin_member_router.get("/:id/memberships", getMembershipHistory);
admin_member_router.post("/:id/memberships", createMembership);
admin_member_router.post("/:id/renew", renewMembership);
admin_member_router.post("/:id/freeze", freezeMembership);
admin_member_router.post("/:id/unfreeze", unfreezeMembership);
admin_member_router.post("/:id/change-plan", changeMembershipPlan);

module.exports = admin_member_router;
