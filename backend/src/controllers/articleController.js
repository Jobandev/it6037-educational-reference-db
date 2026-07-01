const articleService = require("../services/articleService");
const { successResponse, errorResponse } = require("../utils/apiResponse");

const handleServiceError = (res, next, error) => {
  if (error.statusCode) {
    return errorResponse(res, error.message, [], error.statusCode);
  }

  return next(error);
};

const getAllArticles = async (req, res, next) => {
  try {
    const articles = await articleService.getAllArticles();

    return successResponse(
      res,
      "Articles retrieved successfully",
      { articles },
      200
    );
  } catch (error) {
    return handleServiceError(res, next, error);
  }
};

const getArticleById = async (req, res, next) => {
  try {
    const article = await articleService.getArticleById(req.params.id);

    return successResponse(
      res,
      "Article retrieved successfully",
      { article },
      200
    );
  } catch (error) {
    return handleServiceError(res, next, error);
  }
};

const searchArticlesByTitle = async (req, res, next) => {
  try {
    const articles = await articleService.searchArticlesByTitle(req.query.q);

    return successResponse(
      res,
      "Article search completed successfully",
      { articles },
      200
    );
  } catch (error) {
    return handleServiceError(res, next, error);
  }
};

const getArticlesByCategory = async (req, res, next) => {
  try {
    const articles = await articleService.getArticlesByCategory(
      req.params.categoryId
    );

    return successResponse(
      res,
      "Category articles retrieved successfully",
      { articles },
      200
    );
  } catch (error) {
    return handleServiceError(res, next, error);
  }
};

const createArticle = async (req, res, next) => {
  try {
    const article = await articleService.createArticle(req.body, req.user.id);

    return successResponse(
      res,
      "Article created successfully",
      { article },
      201
    );
  } catch (error) {
    return handleServiceError(res, next, error);
  }
};

const updateArticle = async (req, res, next) => {
  try {
    const article = await articleService.updateArticle(
      req.params.id,
      req.body,
      req.user.id
    );

    return successResponse(
      res,
      "Article updated successfully",
      { article },
      200
    );
  } catch (error) {
    return handleServiceError(res, next, error);
  }
};

const deleteArticle = async (req, res, next) => {
  try {
    await articleService.deleteArticle(req.params.id);

    return successResponse(
      res,
      "Article deleted successfully",
      {},
      200
    );
  } catch (error) {
    return handleServiceError(res, next, error);
  }
};

module.exports = {
  getAllArticles,
  getArticleById,
  searchArticlesByTitle,
  getArticlesByCategory,
  createArticle,
  updateArticle,
  deleteArticle,
};
