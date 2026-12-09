const mongoose = require("mongoose");

const member_schema = mongoose.Schema(
  {
    // كود العضو اللي بيظهر في الفرونت زي GX-1001 (زي الـ id بتاع الأجهزة)
    id: { type: String, required: true, unique: true },
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
      minlength: [3, "Enter the member's full name."],
    },
    // بنخزن التليفون من غير مسافات، ومينفعش عضوين ليهم نفس الرقم
    phone: {
      type: String,
      required: [true, "Phone is required"],
      unique: true,
      match: [/^01[0125]\d{8}$/, "Enter a valid Egyptian mobile number (11 digits, starts with 01)."],
    },
    // الإيميل اختياري، بس لو اتكتب لازم يكون صح
    email: {
      type: String,
      default: "",
      lowercase: true,
      trim: true,
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Enter a valid email address."],
    },
    // التواريخ بنخزنها نص "YYYY-MM-DD" زي ما الفرونت بيستخدمها
    dateOfBirth: {
      type: String,
      required: [true, "Date of birth is required"],
      match: [/^\d{4}-\d{2}-\d{2}$/, "Select the date of birth."],
    },
    gender: {
      type: String,
      enum: { values: ["Male", "Female"], message: "Select a gender." },
      required: [true, "Select a gender."],
    },
    // نفس شكل الصورة اللي في users model (رابط Cloudinary + الـ id بتاعها)
    photo: {
      url: { type: String, default: "" },
      id: { type: String, default: "" },
    },
    notes: { type: String, default: "", trim: true },
    joinDate: { type: String, required: true },
  },
  { timestamps: true },
);

// اسم الموديل لازم يكون "Member" عشان attendance.model.js بيعمل ref: "Member"
const member_model = mongoose.model("Member", member_schema);

module.exports = member_model;
