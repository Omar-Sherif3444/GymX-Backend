const machines_model = require("../../model/machines/machines.model.js");
const upload_machine_image = require("../../services/upload_machine_image.service.js");

const machines_edit = async (req, res, next) => {
  const { id } = req.params;
  const updatedData = req.body;
  const image = req.file;

  try {
    const machine = await machines_model.findOne({ id });

    if (!machine) {
      return res.status(404).json({
        status: 404,
        message: "machine not found",
        data: null,
      });
    }

    Object.assign(machine, updatedData);

    if (image) {
      const updated_image = await upload_machine_image(image.buffer);

      machine.image = {
        url: updated_image.url,
        id: updated_image.id,
      };
    }

    await machine.save();

    return res.status(200).json({
      status: 200,
      message: "machine updated successfully",
      data: null,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = machines_edit;
