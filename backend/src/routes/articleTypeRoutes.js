const express = require("express");
const { body } = require("express-validator");

const articleTypeController = require("../controllers/articleTypeController");
const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");
const validateMiddleware = require("../middleware/validateMiddleware");

const router = express.Router();

const articleTypeValidator = [
  body("name")
    .trim()
    .notEmpty()
    .withMessage("Article type name is required"),
  body("description")
    .optional()
    .trim(),
];

router.get(
  "/",
  authMiddleware,
  roleMiddleware("tutor", "admin"),
  articleTypeController.getArticleTypes
);

router.post(
  "/",
  authMiddleware,
  roleMiddleware("admin"),
  articleTypeValidator,
  validateMiddleware,
  articleTypeController.createArticleType
);

router.put(
  "/:id",
  authMiddleware,
  roleMiddleware("admin"),
  articleTypeValidator,
  validateMiddleware,
  articleTypeController.updateArticleType
);

router.delete(
  "/:id",
  authMiddleware,
  roleMiddleware("admin"),
  articleTypeController.deleteArticleType
);

module.exports = router;
