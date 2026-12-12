const error = (er, req, res, next) => {
  const code = er.statusCode || 500;

  res.status(code).json({
    status: code,
    message: `${er.message || "something went wrong"}`,
    data: null,
  });
};

module.exports = error;
