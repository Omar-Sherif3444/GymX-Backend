const attendance = require("../../model/attendance.model.js");
const membership = require("../../model/membership.model.js");
const leads = require("../../models/Lead.js");

const getReportsDetails = async (req, res) => {
  try {
    const { type, startDate, endDate } = req.query;
    const dateRe = /^\d{4}-\d{2}-\d{2}$/;
    if (!dateRe.test(startDate || "") || !dateRe.test(endDate || "")) {
      return res.status(400).json({
        status: 400,
        message: "Dates must be YYYY-MM-DD",
        data: null,
      });
    }
    const start = new Date(startDate);
    const end = new Date(endDate);

    if (isNaN(start) || isNaN(end)) {
      return res.status(400).json({
        status: 400,
        message: "Invalid date format",
        data: null,
      });
    }

    if (start > end) {
      return res.status(400).json({
        status: 400,
        message: "Start date cannot be greater than end date",
        data: null,
      });
    }

    start.setHours(0, 0, 0, 0);
    end.setHours(23, 59, 59, 999);
    let rows;

    if (type === "revenue") {
      rows = (await membership.find()).filter(
        (m) => m.paymentDate >= startDate && m.paymentDate <= endDate,
      );
    } else if (type === "attendance") {
      rows = (await attendance.find()).filter(
        (r) => r.checkInTime >= start && r.checkInTime <= end,
      );
    } else if (type === "leads") {
      rows = (await leads.find()).filter(
        (l) => l.createdAt >= start && l.createdAt <= end,
      );
    } else {
      return res.status(400).json({
        status: 400,
        message: "type must be revenue, attendance or leads",
        data: null,
      });
    }

    return res.status(200).json({
      status: 200,
      message: "Report Details",
      data: { type, total: rows.length, rows },
    });
  } catch (e) {
    return res
      .status(500)
      .json({ status: 500, message: e.message, data: null });
  }
};

module.exports = { getReportsDetails };
