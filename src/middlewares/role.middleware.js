const ApiError = require("../utils/ApiError");

const role = (...allowed) => (req, res, next) => {
  if (!req.user) {
    return next(new ApiError(401, "Authentication required"));
  }
  if (!allowed.includes(req.user.role)) {
    return next(new ApiError(403, "Forbidden"));
  }
  return next();
};

module.exports = role;
