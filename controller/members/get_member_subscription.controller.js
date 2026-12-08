const user_model = require("../../model/users/users.model.js");

const member_subscription_data = async (req, res) => {
  const { id } = req.body;
  if (!id) {
    return res.status(400).json({
      status: 400,
      message: "error in receiving data",
      data: null,
    });
  }
  try {
    const check_subscription = await user_model.findOne(
      { id },
      "name subscription",
    );
    if (!check_subscription) {
      return res.status(404).json({
        status: 404,
        message: "user not found",
        data: null,
      });
    }
    if (!check_subscription.subscription) {
      return res.status(404).json({
        status: 404,
        message: "user not subscribed",
        data: null,
      });
    }
    return res.status(200).json({
      status: 200,
      message: "data retrieved successfully",
      data: check_subscription,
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

module.exports = member_subscription_data;
