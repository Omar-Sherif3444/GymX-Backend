// الباقات نفس اللي في الفرونت إند بالظبط (PLANS في membersApi.js)
// السعر والمدة بناخدهم من هنا مش من الفرونت، عشان محدش يبعت سعر غلط
const PLANS = [
  { id: "monthly", name: "Monthly", months: 1, price: 600 },
  { id: "quarterly", name: "3-Month", months: 3, price: 1500 },
  { id: "semiannual", name: "6-Month", months: 6, price: 2700 },
  { id: "annual", name: "Annual", months: 12, price: 4800 },
];

const get_plan = (planId) => {
  return PLANS.find((plan) => plan.id === planId);
};

// ---- التواريخ: كلها نصوص "YYYY-MM-DD" زي الفرونت ----

const ONE_DAY = 24 * 60 * 60 * 1000;

// تاريخ النهارده بتوقيت القاهرة (السيرفر ممكن يكون شغال بتوقيت تاني)
const today_iso = () => {
  return new Date().toLocaleDateString("en-CA", { timeZone: "Africa/Cairo" });
};

// بنزود (أو ننقص) أيام على تاريخ
const add_days = (iso, days) => {
  const date = new Date(`${iso}T00:00:00Z`);
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
};

// بنزود شهور، ولو اليوم مش موجود في الشهر الجديد بناخد آخر يوم فيه
// مثلاً 31 يناير + شهر = 28 فبراير (نفس حساب الفرونت)
const add_months = (iso, months) => {
  const date = new Date(`${iso}T00:00:00Z`);
  const day = date.getUTCDate();
  date.setUTCDate(1);
  date.setUTCMonth(date.getUTCMonth() + months);
  const last_day = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + 1, 0)).getUTCDate();
  date.setUTCDate(Math.min(day, last_day));
  return date.toISOString().slice(0, 10);
};

// عدد الأيام بين تاريخين
const days_between = (from, to) => {
  return Math.round((new Date(`${to}T00:00:00Z`) - new Date(`${from}T00:00:00Z`)) / ONE_DAY);
};

const valid_date = (value) => {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
};

module.exports = {
  valid_date,
  get_plan,
  today_iso,
  add_days,
  add_months,
  days_between,
};
