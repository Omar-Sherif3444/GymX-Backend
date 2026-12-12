const Attendance = require("../model/attendance.model.js");
const Membership = require("../model/membership.model.js");
const Member = require("../model/member.model.js");
const Machine = require("../model/machines/machines.model.js");

const DAY = 24 * 60 * 60 * 1000;
const GYM_CAPACITY = 80;

const getAdminDashboard = async (req, res) => {
  try {
    const attendance = await Attendance.find();
    const members = await Member.find();
    const memberships = await Membership.find();
    const machines = await Machine.find();

    const now = new Date();

    const today = now.toLocaleDateString("en-CA");

    const nextWeekDate = new Date();
    nextWeekDate.setDate(nextWeekDate.getDate() + 7);
    const nextWeek = nextWeekDate.toLocaleDateString("en-CA");

    const thirtyDaysAgoDate = new Date();
    thirtyDaysAgoDate.setDate(thirtyDaysAgoDate.getDate() - 30);
    const thirtyDaysAgo = thirtyDaysAgoDate.toLocaleDateString("en-CA");

    const startOfToday = new Date();
    startOfToday.setHours(0, 0, 0, 0);

    const current = memberships.filter((m) => {
      const newer = memberships.find(
        (other) =>
          String(other.member) === String(m.member) &&
          other.createdAt > m.createdAt,
      );
      return !newer;
    });

    const inside = attendance.filter(
      (r) => !r.checkOutTime && r.checkInTime >= startOfToday,
    );

    const checkInsToday = attendance.filter(
      (r) => r.checkInTime >= startOfToday,
    ).length;

    const expiringSoon = current.filter(
      (m) => m.endDate >= today && m.endDate <= nextWeek,
    ).length;

    const newMembers = members.filter(
      (member) => member.joinDate >= thirtyDaysAgo,
    ).length;

    const lastPayments = memberships.filter(
      (m) => m.paymentDate >= thirtyDaysAgo,
    );
    let revenue = 0;
    for (const m of lastPayments) {
      revenue += m.amount;
    }

    const working = machines.filter((m) => m.state === "working").length;
    const maintenance = machines.filter((m) => m.state === "under maintenance");
    const maintenanceList = maintenance.map((m) => m.name);

    const inGymNow = [];

    for (const record of inside) {
      const member = members.find(
        (m) => String(m._id) === String(record.member),
      );
      const membership = current.find(
        (c) => String(c.member) === String(record.member),
      );

      let daysLeft = null;
      let status = null;

      if (membership) {
        daysLeft = Math.round(
          (new Date(membership.endDate) - new Date(today)) / DAY,
        );

        if (daysLeft < 0) {
          status = "Expired";
        } else if (daysLeft <= 7) {
          status = "Expiring";
        } else {
          status = "Active";
        }
      }

      inGymNow.push({
        memberId: String(record.member),
        name: member ? member.name : null,
        checkInTime: record.checkInTime,
        minutesInside: Math.round((now - record.checkInTime) / 60000),
        status,
        daysLeft,
      });
    }

    const newestFirst = [...memberships].sort(
      (a, b) => b.createdAt - a.createdAt,
    );
    const recentActivity = [];

    for (const ms of newestFirst.slice(0, 4)) {
      const member = members.find((m) => String(m._id) === String(ms.member));

      recentActivity.push({
        name: member ? member.name : null,
        type: ms.type,
        planId: ms.planId,
        amount: ms.amount,
        date: ms.paymentDate,
      });
    }

    return res.status(200).json({
      status: 200,
      message: "Admin Dashboard",
      data: {
        cards: {
          inGymNow: inside.length,
          capacity: GYM_CAPACITY,
          checkInsToday,
          expiringSoon,
          newMembers,
          underMaintenance: maintenance.length,
          revenue,
        },
        inGymNow,
        machines: {
          working,
          underMaintenance: maintenance.length,
          maintenanceList,
        },
        recentActivity,
      },
    });
  } catch (e) {
    return res
      .status(500)
      .json({ status: 500, message: e.message, data: null });
  }
};

module.exports = { getAdminDashboard };
