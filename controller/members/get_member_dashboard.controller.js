const User = require("../../model/users/users.model.js");

const member_dashboard_data = async (req, res) => {
  const id = req.params.id;
  if (!id) {
    return res.status(400).json({
      status: 400,
      message: "error in receiving data",
      data: null,
    });
  }

  try {
    const check_member = await User.findOne(
      { id },
      "id name email profileImage",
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
      message: "data retrieved successfully ",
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
