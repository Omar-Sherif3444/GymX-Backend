const member_model = require("../../model/member.model.js");
const membership_model = require("../../model/membership.model.js");
const { get_plan, today_iso, add_months } = require("../../services/membership.service.js");
const { format_member } = require("../../services/member.service.js");

// POST /api/members/:id/renew   body: { planId, paymentMethod }
// نفس قاعدة الفرونت: لو الاشتراك لسه شغال بنزود مدة الباقة على تاريخ الانتهاء
// ولو خلص بنبدأ فترة جديدة من النهارده
const renewMembership = async (req, res) => {
  const { id } = req.params;
  const { planId, paymentMethod } = req.body;

  const plan = get_plan(planId);
  if (!plan || !paymentMethod) {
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

    // بنجيب الاشتراك الحالي بتاع العضو
    const current = await membership_model.findOne({ member: member._id }).sort({ createdAt: -1 });

    // لو الاشتراك منتهي (أو مفيش) بنبدأ اشتراك جديد من النهارده
    const today = today_iso();
    let start = today;
    let from = today;
    let frozen_until = null;

    // لو لسه شغال: نفس تاريخ البداية، والمدة بتتزود على تاريخ الانتهاء، والتجميد (لو موجود) بيفضل
    if (current && current.endDate >= today) {
      start = current.startDate;
      from = current.endDate;
      frozen_until = current.frozenUntil;
    }

    await membership_model.create({
      member: member._id,
      type: "renewal",
      planId,
      amount: plan.price,
      paymentMethod,
      paymentDate: today,
      startDate: start,
      endDate: add_months(from, plan.months),
      frozenUntil: frozen_until,
    });

    const memberships = await membership_model.find({ member: member._id }).sort({ createdAt: -1 });

    return res.status(200).json({
      status: 200,
      message: "membership renewed successfully",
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

module.exports = renewMembership;
