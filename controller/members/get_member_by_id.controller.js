const member_model = require("../../model/member.model.js");
const membership_model = require("../../model/membership.model.js");
const { format_member } = require("../../services/member.service.js");

// GET /api/members/:id
// عضو واحد + اشتراكه والمدفوعات (بتستخدم في صفحة Registration Success)
const getMemberById = async (req, res) => {
  const { id } = req.params;

  try {
    // هنا بنتأكد إن العضو موجود في الداتابيز
    const member = await member_model.findOne({ id });
    if (!member) {
      return res.status(404).json({
        status: 404,
        message: "Member not found.",
        data: null,
      });
    }

    const memberships = await membership_model.find({ member: member._id }).sort({ createdAt: -1 });

    return res.status(200).json({
      status: 200,
      message: "member retrieved successfully",
      data: format_member(member, memberships),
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

module.exports = getMemberById;
