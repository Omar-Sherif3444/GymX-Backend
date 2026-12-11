const cloudinary = require("../config/cloudinary.js");

const image_folder = {
  MACHINE: "machines_images",
  PROFILE: "profiles_images",
  STAFF: "staff_images",
};

const upload_image = async (buffer, folder) => {
  return new Promise((res, rej) => {
    const upload = cloudinary.uploader.upload_stream(
      {
        folder,
        resource_type: "image",
      },
      (err, data) => {
        if (err) {
          return rej(err);
        }
        res({
          url: data.secure_url,
          id: data.public_id,
        });
      },
    );

    upload.end(buffer);
  });
};
module.exports = { upload_image, image_folder };
