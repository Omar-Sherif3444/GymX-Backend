const mongoose = require("mongoose");

// كل document هنا = عملية اشتراك اتدفعت (تسجيل - تجديد - تغيير باقة)
// وكلهم مع بعض هما الـ history بتاع العضو، وأحدث واحد هو الاشتراك الحالي
const membership_schema = mongoose.Schema(
  {
    // العضو صاحب الاشتراك (علاقة مع Member model)
    member: { type: mongoose.Schema.Types.ObjectId, ref: "Member", required: true },
    type: {
      type: String,
      enum: ["new", "renewal", "plan_change"],
      default: "new",
    },
    planId: {
      type: String,
      enum: { values: ["monthly", "quarterly", "semiannual", "annual"], message: "Choose a membership plan." },
      required: [true, "Choose a membership plan."],
    },
    // المبلغ اللي اتدفع في العملية دي
    amount: { type: Number, required: true },
    paymentMethod: {
      type: String,
      enum: { values: ["Cash", "Card", "InstaPay", "Vodafone Cash"], message: "Select how the member paid." },
      required: [true, "Select how the member paid."],
    },
    paymentDate: { type: String, required: true },
    startDate: { type: String, required: true },
    endDate: { type: String, required: true },
    // لو الاشتراك متجمد: الدخول ممنوع لحد التاريخ ده
    frozenUntil: { type: String, default: null },
  },
  { timestamps: true },
);

const membership_model = mongoose.model("Membership", membership_schema);

module.exports = membership_model;
