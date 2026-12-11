const member_model = require("../../model/member.model.js");
const membership_model = require("../../model/membership.model.js");
const { today_iso, add_days } = require("../../services/membership.service.js");
const { format_member } = require("../../services/member.service.js");

// POST /api/members/:id/freeze   body: { days }
// نفس قاعدة الفرونت: الدخول ممنوع لحد النهارده + الأيام، وتاريخ الانتهاء بيتأجل نفس الأيام
const freezeMembership = async (req, res) => {
  const { id } = req.params;
  const days = Number(req.body.days);

  // نفس حد الفرونت: من 1 لـ 90 يوم
  if (!Number.isInteger(days) || days < 1 || days > 90) {
    return res.status(400).json({
      status: 400,
      message: "Enter a whole number of days between 1 and 90.",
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

    const current = await membership_model.findOne({ member: member._id }).sort({ createdAt: -1 });
    const today = today_iso();

    // مينفعش نجمد اشتراك مش موجود أو خلص
    if (!current || current.endDate < today) {
      return res.status(400).json({
        status: 400,
        message: "Expired memberships can't be frozen.",
        data: null,
      });
    }
    if (current.frozenUntil && current.frozenUntil > today) {
      return res.status(400).json({
        status: 400,
        message: "This membership is already frozen.",
        data: null,
      });
    }

    current.frozenUntil = add_days(today, days);
    current.endDate = add_days(current.endDate, days);
    await current.save();

    const memberships = await membership_model.find({ member: member._id }).sort({ createdAt: -1 });

    return res.status(200).json({
      status: 200,
      message: "membership frozen successfully",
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

module.exports = freezeMembership;
