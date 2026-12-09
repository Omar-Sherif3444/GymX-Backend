const USER = require("../../model/users/users.model.js");

const get_member_pass = async (req, res, next) => {
  try {
    const { id } = req.user;

    const user = await USER.findById(id).select("name profileImage isActive");

    if (!user) {
      return res.status(404).json({
        status: 404,
        message: "User not found",
        data: null,
      });
    }

    if (!user.isActive) {
      return res.status(403).json({
        status: 403,
        message: "Account is inactive",
        data: null,
      });
    }

    return res.status(200).json({
      status: 200,
      message: "Member pass retrieved successfully",
      data: {
        id: user._id,
        name: user.name,
        profileImage: user.profileImage,
        qrPayload: user._id.toString(),
      },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = get_member_pass;