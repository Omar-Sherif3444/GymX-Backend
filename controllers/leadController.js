const mongoose = require("mongoose");
const Lead = require("../models/Lead");
require("../models/Product"); // عشان populate("interestedIn") يلاقي الموديل مسجّل

const isValidId = (id) => mongoose.Types.ObjectId.isValid(id);
const send = (res, status, message, data = null) =>
  res.status(status).json({ status, message, data });
const STATUSES = ["new", "contacted", "interested", "converted", "lost"];

// POST /api/leads
exports.createLead = async (req, res) => {
  try {
    const lead = await Lead.create(req.body);
    return send(res, 201, "lead created successfully", lead);
  } catch (err) {
    return send(res, 400, err.message);
  }
};

// GET /api/leads?status=new&assignedTo=<id>
exports.getAllLeads = async (req, res) => {
  try {
    const filter = {};
    if (req.query.status) filter.status = req.query.status;
    if (req.query.assignedTo) filter.assignedTo = req.query.assignedTo;

    // لما موديل الـ User/Staff يترفع، زوّد: .populate("assignedTo", "name email")
    const leads = await Lead.find(filter)
      .populate("interestedIn", "name price")
      .sort({ createdAt: -1 });

    return send(res, 200, "leads fetched successfully", leads);
  } catch (err) {
    return send(res, 500, err.message);
  }
};

// GET /api/leads/:id
exports.getLeadById = async (req, res) => {
  try {
    if (!isValidId(req.params.id)) return send(res, 400, "invalid lead id");

    const lead = await Lead.findById(req.params.id).populate(
      "interestedIn",
      "name price"
    );
    if (!lead) return send(res, 404, "lead not found");

    return send(res, 200, "lead fetched successfully", lead);
  } catch (err) {
    return send(res, 500, err.message);
  }
};

// PUT /api/leads/:id
exports.updateLead = async (req, res) => {
  try {
    if (!isValidId(req.params.id)) return send(res, 400, "invalid lead id");

    // الحالة والتعيين ليهم endpoints خاصة بيهم
    const { status, assignedTo, ...data } = req.body;

    const lead = await Lead.findByIdAndUpdate(req.params.id, data, {
      new: true,
      runValidators: true,
    });
    if (!lead) return send(res, 404, "lead not found");

    return send(res, 200, "lead updated successfully", lead);
  } catch (err) {
    return send(res, 400, err.message);
  }
};

// DELETE /api/leads/:id
exports.deleteLead = async (req, res) => {
  try {
    if (!isValidId(req.params.id)) return send(res, 400, "invalid lead id");

    const lead = await Lead.findByIdAndDelete(req.params.id);
    if (!lead) return send(res, 404, "lead not found");

    return send(res, 200, "lead deleted successfully");
  } catch (err) {
    return send(res, 500, err.message);
  }
};

// PATCH /api/leads/:id/status   body: { "status": "contacted" }
exports.updateLeadStatus = async (req, res) => {
  try {
    const { status } = req.body;

    if (!isValidId(req.params.id)) return send(res, 400, "invalid lead id");
    if (!STATUSES.includes(status))
      return send(res, 400, `status must be one of: ${STATUSES.join(", ")}`);

    const lead = await Lead.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );
    if (!lead) return send(res, 404, "lead not found");

    return send(res, 200, "lead status updated successfully", lead);
  } catch (err) {
    return send(res, 500, err.message);
  }
};

// PATCH /api/leads/:id/assign   body: { "staffId": "<userId>" }
exports.assignLeadToStaff = async (req, res) => {
  try {
    const { staffId } = req.body;

    if (!isValidId(req.params.id)) return send(res, 400, "invalid lead id");
    if (!isValidId(staffId)) return send(res, 400, "invalid staff id");

    // لما موديل الـ User/Staff يترفع، تأكد إن الموظف موجود:
    // const staff = await User.findById(staffId);
    // if (!staff) return send(res, 404, "staff not found");

    const lead = await Lead.findByIdAndUpdate(
      req.params.id,
      { assignedTo: staffId },
      { new: true }
    );
    if (!lead) return send(res, 404, "lead not found");

    return send(res, 200, "lead assigned to staff successfully", lead);
  } catch (err) {
    return send(res, 500, err.message);
  }
};
