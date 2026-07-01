const User = require("../models/User");
const { successResponse, errorResponse } = require("../utils/apiResponse");
const mongoose = require("mongoose");

const allowedRoles = ["student", "tutor", "admin"];
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const createUserByAdmin = async (req, res, next) => {
  try {
    const { name, email, password, role } = req.body;
    const normalizedName = typeof name === "string" ? name.trim() : "";
    const normalizedEmail = typeof email === "string" ? email.trim().toLowerCase() : "";
    const normalizedPassword = typeof password === "string" ? password : "";

    if (!normalizedName || !normalizedEmail || !normalizedPassword || !role) {
      return errorResponse(
        res,
        "Name, email, password, and role are required",
        [],
        400
      );
    }

    if (!emailPattern.test(normalizedEmail)) {
      return errorResponse(res, "Email must be valid", [], 400);
    }

    if (normalizedPassword.length < 8) {
      return errorResponse(res, "Password must be at least 8 characters", [], 400);
    }

    if (!allowedRoles.includes(role)) {
      return errorResponse(
        res,
        "Role must be student, tutor, or admin",
        [],
        400
      );
    }

    const existingUser = await User.findOne({ email: normalizedEmail }).lean();

    if (existingUser) {
      return errorResponse(res, "Email is already registered", [], 409);
    }

    const user = await User.create({
      name: normalizedName,
      email: normalizedEmail,
      password: normalizedPassword,
      role,
    });

    return successResponse(
      res,
      "User created successfully",
      { user },
      201
    );
  } catch (error) {
    return next(error);
  }
};

const getUsers = async (req, res, next) => {
  try {
    const users = await User.find({})
      .select("-password")
      .sort({ name: 1 })
      .lean();

    return successResponse(
      res,
      "Users retrieved successfully",
      { users },
      200
    );
  } catch (error) {
    return next(error);
  }
};

const deleteUserByAdmin = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return errorResponse(res, "Invalid user id", [], 400);
    }

    if (req.user._id.toString() === id) {
      return errorResponse(res, "Admins cannot delete their own account", [], 400);
    }

    const user = await User.findById(id);

    if (!user) {
      return errorResponse(res, "User not found", [], 404);
    }

    if (user.role === "admin") {
      const adminCount = await User.countDocuments({ role: "admin" });

      if (adminCount <= 1) {
        return errorResponse(res, "Cannot delete the last admin account", [], 409);
      }
    }

    await user.deleteOne();

    return successResponse(
      res,
      "User deleted successfully",
      { deletedUserId: id },
      200
    );
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  createUserByAdmin,
  deleteUserByAdmin,
  getUsers,
};
