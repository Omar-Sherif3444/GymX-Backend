const machines_model = require("../../model/machines/machines.model.js");
const {
  upload_image,
  image_folder,
} = require("../../services/upload_image.service.js");

const add_machine = async (req, res, next) => {
  const machine_data = req.body;

  try {
    const { id, name, description, howToUse, muscle } = machine_data;

    if (!id || !name || !description || !howToUse) {
      return res.status(400).json({
        status: 400,
        message: "Base data are required",
        data: null,
      });
    }

    if (!req.file) {
      return res.status(400).json({
        status: 400,
        message: "Machine image is required",
        data: null,
      });
    }

    const check_machine = await machines_model.findOne({ id });

    if (check_machine) {
      return res.status(409).json({
        status: 409,
        message: "Machine already exists",
        data: null,
      });
    }

    const machine_image = await upload_image(
      req.file.buffer,
      image_folder.MACHINE,
    );

    const new_machine = await machines_model.create({
      ...machine_data,

      muscle: Array.isArray(muscle)
        ? muscle
        : muscle
          ? muscle
              .split(",")
              .map((item) => item.trim())
              .filter(Boolean)
          : [],

      image: {
        url: machine_image.url,
        id: machine_image.id,
      },
    });

    return res.status(201).json({
      status: 201,
      message: "Machine added successfully",
      data: null,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = add_machine;
