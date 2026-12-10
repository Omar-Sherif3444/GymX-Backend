const machines_model = require("../../model/machines/machines.model.js");
const {
  upload_image,
  image_folder,
} = require("../../services/upload_image.service.js");

const add_machine = async (req, res, next) => {
  const { id, name, description, howToUse } = req.body;
  // const buffer = req.file.buffer;

  if (!id || !name || !description || !howToUse) {
    return res.status(400).json({
      status: 400,
      message: "Base data are required",
      data: null,
    });
  }

  try {
    const check_machine = await machines_model.findOne({ id });

    const machine_image = await upload_image(
      req.file.buffer,
      image_folder.MACHINE,
    );

    if (check_machine) {
      return res.status(409).json({
        status: 409,
        message: "Machine already exists",
        data: null,
      });
    }

    await machines_model.create({
      id,
      name,
      description,
      howToUse,
      image: { url: machine_image.url, id: machine_image.id },
    });

    return res.status(201).json({
      status: 201,
      message: "machine add successfully",
      data: null,
    });
  } catch (e) {
    throw new Error(`Failed to connect to the database due to ${e.message}`);
  }
};

module.exports = add_machine;
