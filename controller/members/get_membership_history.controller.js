const member_model = require("../../model/member.model.js");
const membership_model = require("../../model/membership.model.js");
const { get_plan } = require("../../services/membership.service.js");

// GET /api/members/:id/memberships
// كل عمليات الاشتراك اللي العضو عملها، الأحدث الأول
const getMembershipHistory = async (req, res) => {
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

    // أول واحد في الترتيب هو الاشتراك الحالي
    const data = memberships.map((membership, index) => {
      return {
        id: membership._id,
        type: membership.type,
        planId: membership.planId,
        planName: get_plan(membership.planId).name,
        amount: membership.amount,
        paymentMethod: membership.paymentMethod,
        paymentDate: membership.paymentDate,
        startDate: membership.startDate,
        endDate: membership.endDate,
        frozenUntil: membership.frozenUntil,
        isCurrent: index === 0,
      };
    });

    return res.status(200).json({
      status: 200,
      message: "membership history retrieved successfully",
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

module.exports = getMembershipHistory;
