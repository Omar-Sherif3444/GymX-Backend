const machines_model = require("../../model/machines/machines.model.js");

const machines_data = async (req, res, next) => {
  try {
    const check_machines = await machines_model.find({});

    if (check_machines.length === 0) {
      return res.status(404).json({
        status: 404,
        message: "no machines found",
        data: null,
      });
    }

    res.status(200).json({
      status: 200,
      message: "machines data retrieved successfully",
      data: check_machines,
    });
  } catch (e) {
    next(e);
  }
};

module.exports = machines_data;
