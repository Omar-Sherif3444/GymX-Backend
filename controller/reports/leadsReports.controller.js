const Leads = require("../../models/Lead.js");

const getLeadsReport = async (req, res) => {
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

    start.setHours(0, 0, 0, 0);
    end.setHours(23, 59, 59, 999);

    const leads = (await Leads.find()).filter(
      (lead) => lead.createdAt >= start && lead.createdAt <= end,
    );

    const converted = leads.filter(
      (lead) => lead.status === "converted",
    ).length;

    const conversionRate = leads.length
      ? Math.round((converted / leads.length) * 100)
      : 0;

    return res.status(200).json({
      status: 200,
      message: "Lead Conversion Report",
      data: { totalLeads: leads.length, converted, conversionRate },
    });
  } catch (e) {
    return res
      .status(500)
      .json({ status: 500, message: e.message, data: null });
  }
};

module.exports = { getLeadsReport };
