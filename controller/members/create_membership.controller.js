const member_model = require("../../model/member.model.js");
const membership_model = require("../../model/membership.model.js");
const { get_plan, today_iso, add_months } = require("../../services/membership.service.js");
const { format_member } = require("../../services/member.service.js");

// POST /api/members/:id/memberships
// اشتراك جديد لعضو موجود مالوش اشتراك شغال
const createMembership = async (req, res) => {
  const { id } = req.params;
  const { planId, paymentMethod, startDate } = req.body;

  const plan = get_plan(planId);
  if (!plan || !paymentMethod) {
    return res.status(400).json({
      status: 400,
      message: "Base data are required",
      data: null,
    });
  }

  // لو مفيش تاريخ بداية بنبدأ من النهارده، ولو فيه لازم ميكونش في الماضي
  const today = today_iso();
  let start = today;
  if (startDate) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(startDate) || startDate < today) {
      return res.status(400).json({
        status: 400,
        message: "Start date can't be in the past.",
        data: null,
      });
    }
    start = startDate;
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

    // بنجيب الاشتراك الحالي بتاع العضو (أحدث واحد)
    const current = await membership_model.findOne({ member: member._id }).sort({ createdAt: -1 });

    // لو عنده اشتراك لسه شغال مينفعش نعمل واحد جديد فوقه
    if (current && current.endDate >= today) {
      return res.status(409).json({
        status: 409,
        message: "This member already has an active membership.",
        data: null,
      });
    }

    await membership_model.create({
      member: member._id,
      type: "new",
      planId,
      amount: plan.price,
      paymentMethod,
      paymentDate: today,
      startDate: start,
      endDate: add_months(start, plan.months),
    });

    const memberships = await membership_model.find({ member: member._id }).sort({ createdAt: -1 });

    return res.status(201).json({
      status: 201,
      message: "membership created successfully",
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

module.exports = createMembership;
