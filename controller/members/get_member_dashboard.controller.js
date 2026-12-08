const user_model = require("../../model/users/users.model.js");

const member_dashboard_data = async (req, res) => {
  const { id, role } = req.user;
  if (!id || !role) {
    return res.status(400).json({
      status: 400,
      message: "error in receiving data",
      data: null,
    });
  }
  if (role !== "member") {
    return res.status(403).json({
      status: 403,
      message: "access denied",
      data: null,
    });
  }
  try {
    const check_member = await user_model.findOne(
      { id },
      "id name email image subscriptions qrcode",
    );
    if (!check_member) {
      return res.status(404).json({
        status: 404,
        message: "user not found",
        data: null,
      });
    }
    return res.status(200).json({
      status: 200,
      message: "data retrieved successfuly ",
      data: check_member,
    });
  } catch (e) {
    console.error(e);
    return res.status(500).json({
      status: 500,
      message: "Internal server error",
      data: null,
    });
  }
};

module.exports = member_dashboard_data;
