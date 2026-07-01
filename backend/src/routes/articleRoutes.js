const express = require("express");

const articleController = require("../controllers/articleController");
const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");
const validateMiddleware = require("../middleware/validateMiddleware");
const {
  createArticleValidator,
  updateArticleValidator,
} = require("../validators/articleValidators");

const router = express.Router();

router.get(
  "/",
  authMiddleware,
  roleMiddleware("student", "tutor", "admin"),
  articleController.getAllArticles
);

router.get(
  "/search",
  authMiddleware,
  roleMiddleware("student", "tutor", "admin"),
  articleController.searchArticlesByTitle
);

router.get(
  "/category/:categoryId",
  authMiddleware,
  roleMiddleware("student", "tutor", "admin"),
  articleController.getArticlesByCategory
);

router.get(
  "/:id",
  authMiddleware,
  roleMiddleware("student", "tutor", "admin"),
  articleController.getArticleById
);

router.post(
  "/",
  authMiddleware,
  roleMiddleware("tutor", "admin"),
  createArticleValidator,
  validateMiddleware,
  articleController.createArticle
);

router.put(
  "/:id",
  authMiddleware,
  roleMiddleware("tutor", "admin"),
  updateArticleValidator,
  validateMiddleware,
  articleController.updateArticle
);

router.delete(
  "/:id",
  authMiddleware,
  roleMiddleware("admin"),
  articleController.deleteArticle
);

module.exports = router;
