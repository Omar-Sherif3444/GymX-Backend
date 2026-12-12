const machines_model = require("../../model/machines/machines.model.js");
const {
  upload_image,
  image_folder,
} = require("../../services/upload_image.service.js");

const add_machine = async (req, res, next) => {
  try {
    const {
      id,
      name,
      description,
      howToUse,
      muscle,
      bodyType,
      categories,
      difficulty,
    } = req.body;

    if (
      !id ||
      !name ||
      !description ||
      !howToUse ||
      !bodyType ||
      !categories ||
      !difficulty
    ) {
      return res.status(400).json({
        status: 400,
        message: "Please fill in all required fields",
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

    await machines_model.create({
      ...req.body,
      muscle: muscle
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
