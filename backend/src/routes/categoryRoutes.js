const express = require("express");
const { body } = require("express-validator");

const categoryController = require("../controllers/categoryController");
const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");
const validateMiddleware = require("../middleware/validateMiddleware");

const router = express.Router();

const categoryValidator = [
  body("name")
    .trim()
    .notEmpty()
    .withMessage("Category name is required"),
  body("description")
    .optional()
    .trim(),
];

router.get(
  "/",
  authMiddleware,
  roleMiddleware("student", "tutor", "admin"),
  categoryController.getCategories
);

router.post(
  "/",
  authMiddleware,
  roleMiddleware("admin"),
  categoryValidator,
  validateMiddleware,
  categoryController.createCategory
);

router.put(
  "/:id",
  authMiddleware,
  roleMiddleware("admin"),
  categoryValidator,
  validateMiddleware,
  categoryController.updateCategory
);

router.delete(
  "/:id",
  authMiddleware,
  roleMiddleware("admin"),
  categoryController.deleteCategory
);

module.exports = router;
