const member_model = require("../../model/member.model.js");
const membership_model = require("../../model/membership.model.js");
const { today_iso, add_days, days_between } = require("../../services/membership.service.js");
const { format_member } = require("../../services/member.service.js");

// POST /api/members/:id/unfreeze
// نفس قاعدة الفرونت: بيلغي التجميد وبيشيل الأيام اللي متجمدتش من تاريخ الانتهاء
const unfreezeMembership = async (req, res) => {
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

    const current = await membership_model.findOne({ member: member._id }).sort({ createdAt: -1 });
    const today = today_iso();

    // لازم يكون متجمد فعلاً
    if (!current || !current.frozenUntil || current.frozenUntil <= today) {
      return res.status(400).json({
        status: 400,
        message: "This membership is not frozen.",
        data: null,
      });
    }

    // الأيام اللي كانت فاضلة في التجميد بترجع من تاريخ الانتهاء
    const unused_days = days_between(today, current.frozenUntil);
    current.endDate = add_days(current.endDate, -unused_days);
    current.frozenUntil = null;
    await current.save();

    const memberships = await membership_model.find({ member: member._id }).sort({ createdAt: -1 });

    return res.status(200).json({
      status: 200,
      message: "membership unfrozen successfully",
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

module.exports = unfreezeMembership;
