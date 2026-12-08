const cloudinary = require("../config/cloudinary.js");

const upload_machine_image = async (buffer) => {
  return new Promise((res, rej) => {
    const upload = cloudinary.uploader.upload_stream(
      {
        folder: "machines images",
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
module.exports = upload_machine_image;
