const { errorResponse } = require("../utils/apiResponse");

const notFoundHandler = (req, res) => {
  return errorResponse(
    res,
    `Route not found: ${req.originalUrl}`,
    [],
    404
  );
};

const errorHandler = (err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  const errors = process.env.NODE_ENV === "production" ? [] : [err.stack];

  return errorResponse(
    res,
    err.message || "Server error",
    errors,
    statusCode
  );
};

module.exports = {
  notFoundHandler,
  errorHandler,
};
