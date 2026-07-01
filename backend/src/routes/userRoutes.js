const express = require("express");

const userController = require("../controllers/userController");
const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const router = express.Router();

// Seed/admin note:
// If no admin exists yet, create the first administrator through seedDatabase.js.
// Public signup remains intentionally disabled.

router.post(
  "/",
  authMiddleware,
  roleMiddleware("admin"),
  userController.createUserByAdmin
);

router.get(
  "/",
  authMiddleware,
  roleMiddleware("admin"),
  userController.getUsers
);

router.delete(
  "/:id",
  authMiddleware,
  roleMiddleware("admin"),
  userController.deleteUserByAdmin
);

module.exports = router;
