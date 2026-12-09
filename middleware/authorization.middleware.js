const authorization = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        status: 401,
        message: "Unauthorized",
        data: null,
      });
    }

    if (!roles.includes(req.user.rl)) {
      return res.status(403).json({
        status: 403,
        message: "Access denied",
        data: null,
      });
    }

    next();
  };
};

module.exports = authorization;
