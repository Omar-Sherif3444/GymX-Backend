const membership = require("../../model/membership.model.js");

const getMembershipReport = async (req, res) => {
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

    const today = new Date().toLocaleDateString("en-CA");
    const limit = new Date();
    limit.setDate(limit.getDate() + 7);
    const inSevenDays = limit.toLocaleDateString("en-CA");

    const current = memberships.filter((m) => {
      const newer = memberships.find(
        (other) =>
          String(other.member) === String(m.member) &&
          other.createdAt > m.createdAt,
      );
      return !newer;
    });

    const active = current.filter((m) => m.endDate >= today);
    const expiringSoon = active.filter((m) => m.endDate <= inSevenDays).length;
    const ended = memberships.filter(
      (m) =>
        m.endDate >= startDate && m.endDate <= endDate && m.endDate < today,
    ).length;

    const renewals = memberships.filter(
      (m) =>
        m.type === "renewal" &&
        m.paymentDate >= startDate &&
        m.paymentDate <= endDate,
    ).length;
    const renewalRate = ended
      ? Math.min(100, Math.round((renewals / ended) * 100))
      : 0;

    return res.status(200).json({
      status: 200,
      message: "Membership Report",
      data: { activeMembers: active.length, expiringSoon, renewalRate },
    });
  } catch (e) {
    return res
      .status(500)
      .json({ status: 500, message: e.message, data: null });
  }
};

module.exports = { getMembershipReport };
