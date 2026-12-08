const machines_model = require("../../model/machines/machines.model.js");

const machine_data = async (req, res) => {
  const { id } = req.params;
  if (!id) {
    return res.status(400).json({
      status: 400,
      message: "data required",
      data: null,
    });
  }

  try {
    const check_machine = await machines_model.findOne(
      { id },
      "id name image muscle bodyType state categories description howToUse safetyTips difficulty qrCode",
    );

    if (!check_machine) {
      return res.status(404).json({
        status: 404,
        message: "machine doesn't exists",
        data: null,
      });
    }
    res.status(200).json({
      status: 200,
      message: "machines data route for admin and member",
      data: check_machine,
    });
  } catch (e) {
    throw new Error(`faild to retrive data ${e.message}`);
  }
};
module.exports = machine_data;
