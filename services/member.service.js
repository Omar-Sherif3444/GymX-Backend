const { get_plan } = require("./membership.service.js");

// وصف كل نوع عملية في جدول المدفوعات
const descriptions = {
  new: "membership",
  renewal: "renewal",
  plan_change: "plan change",
};

// كل اشتراك اتدفع بيتعرض كسطر في جدول المدفوعات بالشكل اللي الفرونت عايزه
const format_payment = (membership) => {
  return {
    id: membership._id,
    date: membership.paymentDate,
    amount: membership.amount,
    method: membership.paymentMethod,
    description: `${get_plan(membership.planId).name} ${descriptions[membership.type]}`,
  };
};

// بنجمع بيانات العضو + اشتراكاته في الشكل اللي الفرونت مستنيه
// memberships لازم تكون مترتبة من الأحدث للأقدم، فأول واحد هو الاشتراك الحالي
const format_member = (member, memberships) => {
  const current = memberships[0];
  const result = {
    // الـ _id بتاع MongoDB: صفحة الـ Check-in بتاعة زميلنا محتاجاه (attendance بيخزن Member._id)
    _id: member._id,
    id: member.id,
    name: member.name,
    phone: member.phone,
    email: member.email,
    dateOfBirth: member.dateOfBirth,
    gender: member.gender,
    photo: member.photo?.url || null,
    notes: member.notes,
    joinDate: member.joinDate,
    planId: null,
    startDate: null,
    endDate: null,
    frozenUntil: null,
    payments: memberships.map(format_payment),
  };

  if (current) {
    result.planId = current.planId;
    result.startDate = current.startDate;
    result.endDate = current.endDate;
    result.frozenUntil = current.frozenUntil;
  }

  return result;
};

// سجل الحضور (من attendance.model.js) بيتحول لـ { date, checkIn, checkOut } بتوقيت القاهرة
const format_visit = (record) => {
  const time_options = { timeZone: "Africa/Cairo", hour: "2-digit", minute: "2-digit", hourCycle: "h23" };
  let check_out = null;
  if (record.checkOutTime) {
    check_out = record.checkOutTime.toLocaleTimeString("en-GB", time_options);
  }
  return {
    date: record.checkInTime.toLocaleDateString("en-CA", { timeZone: "Africa/Cairo" }),
    checkIn: record.checkInTime.toLocaleTimeString("en-GB", time_options),
    checkOut: check_out,
  };
};

module.exports = {
  format_member,
  format_visit,
};
