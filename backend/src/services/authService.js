const User = require("../models/User");
const generateToken = require("../utils/generateToken");

const createServiceError = (message, statusCode) => {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
};

const formatUser = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
  role: user.role,
});

const loginUser = async ({ email, password }) => {
  const normalizedEmail = email.toLowerCase();
  const user = await User.findOne({ email: normalizedEmail }).select("+password");

  if (!user) {
    throw createServiceError("Invalid email or password", 401);
  }

  const passwordMatches = await user.comparePassword(password);

  if (!passwordMatches) {
    throw createServiceError("Invalid email or password", 401);
  }

  const token = generateToken(user);

  return {
    user: formatUser(user),
    token,
  };
};

const getUserProfile = async (userId) => {
  const user = await User.findById(userId);

  if (!user) {
    throw createServiceError("User not found", 404);
  }

  return formatUser(user);
};

module.exports = {
  loginUser,
  getUserProfile,
};
