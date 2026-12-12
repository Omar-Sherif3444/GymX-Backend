const member_model = require("../../model/member.model.js");
const membership_model = require("../../model/membership.model.js");
const upload_profile_image = require("../../services/upload_profile_image.service.js");
const { valid_date, get_plan, today_iso, add_months } = require("../../services/membership.service.js");
const { format_member } = require("../../services/member.service.js");

// POST /api/members
// تسجيل عضو جديد + أول اشتراك ليه
const createMember = async (req, res) => {
  const { name, phone, email, dateOfBirth, gender, notes, planId, startDate, paymentMethod } = req.body;

  if (!name || !phone || !dateOfBirth || !gender || !planId || !startDate || !paymentMethod) {
    return res.status(400).json({
      status: 400,
      message: "Base data are required",
      data: null,
    });
  }

  const plan = get_plan(planId);
  if (!plan) {
    return res.status(400).json({
      status: 400,
      message: "Choose a membership plan.",
      data: null,
    });
  }

  // نفس قواعد الفرونت: البداية مش في الماضي، والعضو عنده 14 سنة على الأقل
  const today = today_iso();
  if (!valid_date(startDate) || startDate < today) {
    return res.status(400).json({
      status: 400,
      message: "Start date can't be in the past.",
      data: null,
    });
  }
  if (!valid_date(dateOfBirth) || dateOfBirth > add_months(today, -168)) {
    return res.status(400).json({
      status: 400,
      message: "Members must be at least 14 years old.",
      data: null,
    });
  }

  try {
    // بنشيل المسافات من التليفون عشان "0101 234 5678" و "01012345678" يبقوا نفس الرقم
    const clean_phone = String(phone).replace(/\s/g, "");

    // هنا بنتأكد إن مفيش عضو بنفس رقم التليفون
    const check_member = await member_model.findOne({ phone: clean_phone });
    if (check_member) {
      return res.status(409).json({
        status: 409,
        message: "A member with this phone number already exists.",
        data: null,
      });
    }

    // الكود الجديد = كود آخر عضو + 1 (أول عضو بياخد GX-1001)
    const last_member = await member_model.findOne().sort({ createdAt: -1 });
    let number = 1001;
    if (last_member) {
      number = Number(last_member.id.split("-")[1]) + 1;
    }

    // لو الأدمن رفع صورة بنرفعها على Cloudinary بالسيرفيس بتاعة صور البروفايل
    let photo = { url: "", id: "" };
    if (req.file) {
      photo = await upload_profile_image(req.file.buffer);
    }

    const member = await member_model.create({
      id: `GX-${number}`,
      name,
      phone: clean_phone,
      email,
      dateOfBirth,
      gender,
      photo,
      notes,
      joinDate: today,
    });

    // أول اشتراك للعضو: النهاية = البداية + شهور الباقة
    let membership;
    try {
      membership = await membership_model.create({
        member: member._id,
        type: "new",
        planId,
        amount: plan.price,
        paymentMethod,
        paymentDate: today,
        startDate,
        endDate: add_months(startDate, plan.months),
      });
    } catch (e) {
      // لو الاشتراك فشل بنمسح العضو عشان ميفضلش عضو من غير اشتراك
      await member_model.findByIdAndDelete(member._id);
      throw e;
    }

    return res.status(201).json({
      status: 201,
      message: "member created successfully",
      data: format_member(member, [membership]),
    });
  } catch (e) {
    // أخطاء الـ schema (تليفون غلط، إيميل غلط...) بنرجع أول رسالة فيها
    if (e.name === "ValidationError") {
      return res.status(400).json({
        status: 400,
        message: Object.values(e.errors)[0].message,
        data: null,
      });
    }
    // 11000 معناها قيمة unique اتكررت
    if (e.code === 11000) {
      return res.status(409).json({
        status: 409,
        message: "Member already exists, please try again.",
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

module.exports = createMember;
