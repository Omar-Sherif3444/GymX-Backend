const path = require("path");
const multer = require("multer");

const MAX_FILE_SIZE = 5 * 1024 * 1024;
const MAX_FILES = 3;

const ALLOWED_MIME_TYPES = new Set([
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/jfif",
  "image/webp",
]);

const ALLOWED_EXTENSIONS = new Set([".jpeg", ".jpg", ".png", ".jfif", ".webp"]);

const storage = multer.memoryStorage();

const fileFilter = (req, file, cb) => {
  const ext = path.extname(file.originalname || "").toLowerCase();
  const isValidMime = ALLOWED_MIME_TYPES.has(file.mimetype);
  const isValidExt = ALLOWED_EXTENSIONS.has(ext);

  if (isValidMime && isValidExt) {
    return cb(null, true);
  }

  const err = new Error(
    "Invalid file type. Only JPEG, JPG, PNG, JFIF, and WebP images are allowed.",
  );
  err.statusCode = 400;
  err.code = "INVALID_FILE_TYPE";
  return cb(err, false);
};

const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: MAX_FILE_SIZE,
    files: MAX_FILES,
  },
});

module.exports = upload;
