const member_model = require("../../model/member.model.js");
const membership_model = require("../../model/membership.model.js");
const { format_member } = require("../../services/member.service.js");

// PATCH /api/members/:id
// تعديل بيانات التواصل بس (نفس الحقول اللي في دايلوج Edit في الفرونت)
const updateMember = async (req, res) => {
  const { id } = req.params;
  const { name, phone, email, notes } = req.body;

  if (!name || !phone) {
    return res.status(400).json({
      status: 400,
      message: "Base data are required",
      data: null,
    });
  }

  try {
    const member = await member_model.findOne({ id });
    if (!member) {
      return res.status(404).json({
        status: 404,
        message: "Member not found.",
        data: null,
      });
    }

    // الرقم الجديد مينفعش يكون مع عضو تاني غير العضو ده
    const clean_phone = String(phone).replace(/\s/g, "");
    const phone_used = await member_model.findOne({ phone: clean_phone, _id: { $ne: member._id } });
    if (phone_used) {
      return res.status(409).json({
        status: 409,
        message: "Another member already uses this phone number.",
        data: null,
      });
    }

    member.name = name;
    member.phone = clean_phone;
    member.email = email || "";
    if (notes !== undefined) {
      member.notes = notes;
    }
    await member.save();

    const memberships = await membership_model.find({ member: member._id }).sort({ createdAt: -1 });

    return res.status(200).json({
      status: 200,
      message: "member updated successfully",
      data: format_member(member, memberships),
    });
  } catch (e) {
    if (e.name === "ValidationError") {
      return res.status(400).json({
        status: 400,
        message: Object.values(e.errors)[0].message,
        data: null,
      });
    }
    console.error(e);
    return res.status(500).json({
      status: 500,
      message: "Internal server error",
      data: null,
    });
  }
};

module.exports = updateMember;
