const member_model = require("../../model/member.model.js");
const membership_model = require("../../model/membership.model.js");
const { get_plan, today_iso, add_months } = require("../../services/membership.service.js");
const { format_member } = require("../../services/member.service.js");

// POST /api/members/:id/change-plan   body: { planId, paymentMethod }
// بيغير باقة الاشتراك الحالي: تاريخ الانتهاء بيزيد أو يقل بفرق الشهور بين الباقتين
// والمبلغ = سعر الباقة الجديدة - سعر القديمة (لو بالسالب يبقى فلوس راجعة للعضو)
const changeMembershipPlan = async (req, res) => {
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

    const current = await membership_model.findOne({ member: member._id }).sort({ createdAt: -1 });
    const today = today_iso();

    if (!current || current.endDate < today) {
      return res.status(400).json({
        status: 400,
        message: "The membership has expired. Renew it instead.",
        data: null,
      });
    }
    if (current.planId === planId) {
      return res.status(400).json({
        status: 400,
        message: "The member is already on this plan.",
        data: null,
      });
    }

    // بنحسب تاريخ الانتهاء الجديد بفرق الشهور بين الباقة الجديدة والقديمة
    const old_plan = get_plan(current.planId);
    const new_end_date = add_months(current.endDate, plan.months - old_plan.months);

    // لو الباقة الجديدة أقصر من المدة اللي العضو استخدمها خلاص
    if (new_end_date < today) {
      return res.status(400).json({
        status: 400,
        message: "The new plan is too short for this membership.",
        data: null,
      });
    }

    await membership_model.create({
      member: member._id,
      type: "plan_change",
      planId,
      amount: plan.price - old_plan.price,
      paymentMethod,
      paymentDate: today,
      startDate: current.startDate,
      endDate: new_end_date,
      frozenUntil: current.frozenUntil,
    });

    const memberships = await membership_model.find({ member: member._id }).sort({ createdAt: -1 });

    return res.status(200).json({
      status: 200,
      message: "membership plan changed successfully",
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

module.exports = changeMembershipPlan;
