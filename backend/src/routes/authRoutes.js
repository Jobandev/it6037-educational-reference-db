const express = require("express");

const authController = require("../controllers/authController");
const authMiddleware = require("../middleware/authMiddleware");
const validateMiddleware = require("../middleware/validateMiddleware");
const {
  loginValidator,
} = require("../validators/authValidators");

const router = express.Router();

// TODO: Admin User Management feature
// - Admin can create new user accounts.
// - Admin sets name, email, temporary password, and role.
// - Role must be student, tutor, or admin.
// - Password must be hashed with bcrypt.
// - Only admin can access the user creation route.
// - This supports the access matrix securely without open public signup.

router.post("/login", loginValidator, validateMiddleware, authController.loginUser);

router.get("/profile", authMiddleware, authController.getProfile);

module.exports = router;
