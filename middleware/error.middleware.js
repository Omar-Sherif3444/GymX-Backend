const error = (er, req, res) => {
  const code = er.statusCode || 500;

  (res.status(code),
    json({
      status: code,
      message: `${er.message || "server down"}`,
      data: null,
    }));
};

module.exports = error;
