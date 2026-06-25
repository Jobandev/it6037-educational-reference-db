const { errorResponse } = require("../utils/apiResponse");

const roleMiddleware = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      return errorResponse(res, "Forbidden: insufficient permissions", [], 403);
    }

    return next();
  };
};

module.exports = roleMiddleware;
