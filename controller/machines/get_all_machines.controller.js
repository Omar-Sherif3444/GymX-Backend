const machines_model = require("../../model/machines/machines.model.js");

const machines_data = async (req, res, next) => {
  try {
    const check_machine = await machines_model.find(
      {},
      "id name image muscle bodyType state categories description howToUse safetyTips difficulty qrCode",
    );

    if (check_machine.length === 0) {
      return res.status(404).json({
        status: 404,
        message: "no machines found",
        data: null,
      });
    }

    res.status(200).json({
      status: 200,
      message: "machines data retrieved successfully",
      data: check_machine,
    });
  } catch (e) {
    next(e);
  }
};

module.exports = machines_data;
