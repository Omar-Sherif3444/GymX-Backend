const User = require("../../model/users/users.model.js");
const {
  image_folder,
  upload_image,
} = require("../../services/upload_image.service");

const update_member = async (req, res, next) => {
  try {
    const id = req.user.id; // from the token, not from the URL
    const { name, email } = req.body;
    const new_profile_image = req.file;

    const member = await User.findById(id, "name email profileImage");

    if (!member) {
      return res.status(404).json({
        status: 404,
        message: "member not found",
        data: null,
      });
    }

    if (name) member.name = name;
    if (email) member.email = email;

    if (new_profile_image) {
      const updated_image = await upload_image(
        new_profile_image.buffer,
        image_folder.PROFILE,
      );

      member.profileImage = {
        url: updated_image.url,
        id: updated_image.id,
      };
    }

    await member.save();

    return res.status(200).json({
      status: 200,
      message: "profile updated successfully",
      data: null,
    });
  } catch (e) {
    next(e);
  }
};

module.exports = update_member;
