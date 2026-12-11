const attendance = require("../../model/attendance.model.js");

const getAttendanceReport = async (req, res) => {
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

    const checkInReport = (await attendance.find()).filter((record) => {
      return record.checkInTime >= start && record.checkInTime <= end;
    });

    const hours = [];
    for (let h = 6; h <= 21; h++) {
      const label = (h < 10 ? "0" : "") + h + ":00";
      const visits = checkInReport.filter(
        (record) => record.checkInTime.getHours() === h,
      ).length;
      hours.push({ hour: label, visits: visits });
    }

    return res.status(200).json({
      status: 200,
      message: "Attendance Report",
      data: {
        totalCheckIns: checkInReport.length,
        hours: hours,
      },
    });
  } catch (e) {
    return res.status(500).json({
      status: 500,
      message: e.message,
      data: null,
    });
  }
};

module.exports = { getAttendanceReport };
