const membership = require("../../model/membership.model.js");

const getRevenueReport = async (req, res) => {
  try {
    const { startDate, endDate } = req.query;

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

    const memberships = await membership.find();

    let totalRevenue = 0;
    const perDay = {};
    for (const m of memberships) {
      if (m.paymentDate >= startDate && m.paymentDate <= endDate) {
        totalRevenue += m.amount;
        perDay[m.paymentDate] = (perDay[m.paymentDate] || 0) + m.amount;
      }
    }

    const days = [];
    const cursor = new Date(`${startDate}T00:00:00Z`);
    const last = new Date(`${endDate}T00:00:00Z`);
    while (cursor <= last) {
      const key = cursor.toISOString().slice(0, 10);
      days.push({ date: key, amount: perDay[key] || 0 });
      cursor.setUTCDate(cursor.getUTCDate() + 1);
    }

    return res.status(200).json({
      status: 200,
      message: "Revenue Report",
      data: { totalRevenue, days },
    });
  } catch (e) {
    return res
      .status(500)
      .json({ status: 500, message: e.message, data: null });
  }
};

module.exports = { getRevenueReport };
