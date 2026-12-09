const member_model = require("../../model/member.model.js");
const membership_model = require("../../model/membership.model.js");
const attendance_model = require("../../model/attendance.model.js");
const { format_member, format_visit } = require("../../services/member.service.js");

// GET /api/members/:id/details
// البروفايل الكامل: بيانات العضو + الاشتراك + المدفوعات + الحضور
const getMemberDetails = async (req, res) => {
  const { id } = req.params;

  try {
    const member = await member_model.findOne({ id });
    if (!member) {
      return res.status(404).json({
        status: 404,
        message: "Member not found.",
        data: null,
      });
    }

    const memberships = await membership_model.find({ member: member._id }).sort({ createdAt: -1 });

    // الحضور من موديل الـ Attendance بتاع زميلنا، الأحدث الأول
    const visits = await attendance_model.find({ member: member._id }).sort({ checkInTime: -1 });

    const data = format_member(member, memberships);
    data.attendance = visits.map(format_visit);

    return res.status(200).json({
      status: 200,
      message: "member details retrieved successfully",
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

module.exports = getMemberDetails;
