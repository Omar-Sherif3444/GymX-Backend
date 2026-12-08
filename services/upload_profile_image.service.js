const cloudinary = require("../config/cloudinary.js");

const upload_profile_image = async (buffer) => {
  return new Promise((res, rej) => {
    const upload = cloudinary.uploader.upload_stream(
      {
        folder: "profile_images",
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
module.exports = upload_profile_image;
