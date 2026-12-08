
const cloudinary = require("../config/cloudinary.js");

const upload_staff_photo = async (buffer) => {
  return new Promise((res, rej) => {
    const upload = cloudinary.uploader.upload_stream(
      {
        folder: "staff_photos",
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
      }
    );

    upload.end(buffer);
  });
};

module.exports = upload_staff_photo;
