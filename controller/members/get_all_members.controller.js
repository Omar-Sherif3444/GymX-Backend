const member_model = require("../../model/member.model.js");
const membership_model = require("../../model/membership.model.js");
const { format_member } = require("../../services/member.service.js");

// GET /api/members
// كل الأعضاء (البحث والتابات والصفحات بيتعملوا في الفرونت)
const getAllMembers = async (req, res) => {
  try {
    const members = await member_model.find().sort({ createdAt: -1 });

    // بنجيب كل الاشتراكات مرة واحدة، الأحدث الأول
    const memberships = await membership_model.find().sort({ createdAt: -1 });

    // لكل عضو بنختار اشتراكاته بس
    const data = members.map((member) => {
      const member_memberships = memberships.filter(
        (membership) => String(membership.member) === String(member._id),
      );
      return format_member(member, member_memberships);
    });

    return res.status(200).json({
      status: 200,
      message: "members retrieved successfully",
      data,
    });
  } catch (e) {
    console.error(e);
    return res.status(500).json({
      status: 500,
      message: "Internal server error",
      data: null,
    });
  }
};

module.exports = getAllMembers;
