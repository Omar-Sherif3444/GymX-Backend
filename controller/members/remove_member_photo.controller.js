const cloudinary = require("../../config/cloudinary.js");
const User = require("../../model/users/users.model.js");

const remove_member_photo = async (req, res, next) => {
  try {
    const member = await User.findById(req.user.id, "profileImage");

    if (!member) {
      return res.status(404).json({
        status: 404,
        message: "member not found",
        data: null,
      });
    }

    const old_image_id = member.profileImage?.id;

    // clear it in the database
    member.profileImage = { url: "", id: "" };
    await member.save();

    // delete the file from Cloudinary (a failure here shouldn't fail the request)
    if (old_image_id) {
      await cloudinary.uploader.destroy(old_image_id).catch(() => {});
    }

    return res.status(200).json({
      status: 200,
      message: "photo removed successfully",
      data: null,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = remove_member_photo;
