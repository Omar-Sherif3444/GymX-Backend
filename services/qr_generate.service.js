const jwt = require("jsonwebtoken");
const QRCode = require("qrcode");
require("dotenv").config();
const qr_generator = async (id) => {
  const token = jwt.sign({ id }, process.env.JWT_secret);

  const qr_code = await QRCode.toDataURL(token, { width: 600, margin: 2 });
  return qr_code;
};

module.exports = qr_generator;
