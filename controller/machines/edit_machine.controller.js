const cloudinary = require("../../config/cloudinary.js");
const machines_model = require("../../model/machines/machines.model.js");
const {
  upload_image,
  image_folder,
} = require("../../services/upload_image.service.js");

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
      const old_image_id = machine.image?.id;

      const updated_image = await upload_image(
        image.buffer,
        image_folder.MACHINE,
      );
      machine.image = {
        url: updated_image.url,
        id: updated_image.id,
      };

      if (old_image_id) {
        await cloudinary.uploader.destroy(old_image_id);
      }
    }
    await machine.save();

    return res.status(200).json({
      status: 200,
      message: "machine updated successfully",
      data: machine,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = machines_edit;
