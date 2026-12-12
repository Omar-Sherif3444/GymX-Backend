const User = require("../../model/users/users.model");
const qr_generator = require("../../services/qr_generate.service");

const qr_code = async (req, res, next) => {
  try {
    const { id } = req.user; // from the token

    const user = await User.findById(id, "isActive");

    if (!user) {
      return res.status(404).json({
        status: 404,
        message: "member not found",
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

    const qr = await qr_generator(id);

    return res.status(200).json({
      status: 200,
      message: "qr code generated",
      data: qr, // a data URL: "data:image/png;base64,..."
    });
  } catch (e) {
    next(e);
  }
};

module.exports = qr_code;
