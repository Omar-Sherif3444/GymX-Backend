const machines_model = require("../../model/machines/machines.model.js");

const add_machine = async (req, res, next) => {
  const { id, name, description, howToUse } = req.body;

  if (!id || !name || !description || !howToUse) {
    return res.status(400).json({
      status: 400,
      message: "Base data are required",
      data: null,
    });
  }
  try {
    const check_machine = await machines_model.findOne({ id });

    if (check_machine) {
      return res.status(409).json({
        status: 409,
        message: "Machine already exists",
        data: null,
      });
    }

    const new_machine = await machines_model.create(req.body);

    return res.status(201).json({
      status: 201,
      message: "machine add successfully",
      data: new_machine,
    });
  } catch (e) {
    throw new Error(`Failed to connect to the database due to ${e.message}`);
  }
};

module.exports = add_machine;
