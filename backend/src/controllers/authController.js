const authService = require("../services/authService");
const { successResponse, errorResponse } = require("../utils/apiResponse");

const loginUser = async (req, res, next) => {
  try {
    const result = await authService.loginUser(req.body);

    return successResponse(res, "Login successful", result, 200);
  } catch (error) {
    if (error.statusCode) {
      return errorResponse(res, error.message, [], error.statusCode);
    }

    return next(error);
  }
};

const getProfile = async (req, res, next) => {
  try {
    const user = await authService.getUserProfile(req.user.id);

    return successResponse(res, "Profile retrieved successfully", { user }, 200);
  } catch (error) {
    if (error.statusCode) {
      return errorResponse(res, error.message, [], error.statusCode);
    }

    return next(error);
  }
};

module.exports = {
  login: loginUser,
  loginUser,
  getProfile,
};
