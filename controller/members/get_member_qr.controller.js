const User = require("../../model/users/users.model");
const qr_generator = require("../../services/qr_generate.service");

const qr_code = async (req, res) => {
  const id = req.params.id;

  if (!id) {
    return res.status(400).json({
      status: 400,
      message: "failed to recive id",
    });
  }

  try {
    const check_member = await User.findOne({ id }, "role");

    if (!check_member) {
      return res.status(404).json({
        status: 404,
        message: "member not found",
      });
    }
    if (check_member.role !== "member") {
      return res.status(403).json({
        status: 403,
        message: "user must be a member",
      });
    }

    const qr = await qr_generator(id);

    res.status(200).json({
      status: 200,
      message: "qr code generated",
      data: qr,
    });
  } catch (e) {
    throw new Error(e);
  }
};

module.exports = qr_code;
