const { validationResult } = require("express-validator");

const { errorResponse } = require("../utils/apiResponse");

const validateMiddleware = (req, res, next) => {
  const result = validationResult(req);

  if (result.isEmpty()) {
    return next();
  }

  const errors = result.array().map((error) => ({
    field: error.path || error.param,
    message: error.msg,
  }));

  return errorResponse(res, "Validation failed", errors, 400);
};

module.exports = validateMiddleware;
