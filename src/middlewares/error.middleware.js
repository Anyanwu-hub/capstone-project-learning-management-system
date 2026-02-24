const ApiError = require("../utils/ApiError");

const notFoundHandler = (req, res, next) => {
  next(new ApiError(404, `Route not found: ${req.originalUrl}`));
};

const errorHandler = (err, req, res, next) => {
  let statusCode = err.statusCode || 500;
  let message = err.message || "Internal server error";
  let details = err.details || null;

  if (err.code === 11000) {
    statusCode = 409;
    message = "Duplicate key error";
    details = err.keyValue;
  }

  if (err.name === "CastError") {
    statusCode = 400;
    message = "Invalid ID format";
    details = { path: err.path, value: err.value };
  }

  if (process.env.NODE_ENV !== "test") {
    // eslint-disable-next-line no-console
    console.error(err);
  }

  res.status(statusCode).json({
    error: true,
    message,
    details,
  });
};

module.exports = { errorHandler, notFoundHandler };
