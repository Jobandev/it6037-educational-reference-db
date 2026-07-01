const articleTypeService = require("../services/articleTypeService");
const { successResponse, errorResponse } = require("../utils/apiResponse");

const handleServiceError = (res, next, error) => {
  if (error.statusCode) {
    return errorResponse(res, error.message, [], error.statusCode);
  }

  return next(error);
};

const getArticleTypes = async (req, res, next) => {
  try {
    const articleTypes = await articleTypeService.getArticleTypes();

    return successResponse(
      res,
      "Article types retrieved successfully",
      { articleTypes },
      200
    );
  } catch (error) {
    return handleServiceError(res, next, error);
  }
};

const createArticleType = async (req, res, next) => {
  try {
    const articleType = await articleTypeService.createArticleType(req.body);

    return successResponse(
      res,
      "Article type created successfully",
      { articleType },
      201
    );
  } catch (error) {
    return handleServiceError(res, next, error);
  }
};

const updateArticleType = async (req, res, next) => {
  try {
    const articleType = await articleTypeService.updateArticleType(
      req.params.id,
      req.body
    );

    return successResponse(
      res,
      "Article type updated successfully",
      { articleType },
      200
    );
  } catch (error) {
    return handleServiceError(res, next, error);
  }
};

const deleteArticleType = async (req, res, next) => {
  try {
    await articleTypeService.deleteArticleType(req.params.id);

    return successResponse(
      res,
      "Article type deleted successfully",
      {},
      200
    );
  } catch (error) {
    return handleServiceError(res, next, error);
  }
};

module.exports = {
  getArticleTypes,
  createArticleType,
  updateArticleType,
  deleteArticleType,
};
