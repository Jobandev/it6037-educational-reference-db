const categoryService = require("../services/categoryService");
const { successResponse, errorResponse } = require("../utils/apiResponse");

const handleServiceError = (res, next, error) => {
  if (error.statusCode) {
    return errorResponse(res, error.message, [], error.statusCode);
  }

  return next(error);
};

const getCategories = async (req, res, next) => {
  try {
    const categories = await categoryService.getCategories();

    return successResponse(
      res,
      "Categories retrieved successfully",
      { categories },
      200
    );
  } catch (error) {
    return handleServiceError(res, next, error);
  }
};

const createCategory = async (req, res, next) => {
  try {
    const category = await categoryService.createCategory(req.body);

    return successResponse(
      res,
      "Category created successfully",
      { category },
      201
    );
  } catch (error) {
    return handleServiceError(res, next, error);
  }
};

const updateCategory = async (req, res, next) => {
  try {
    const category = await categoryService.updateCategory(req.params.id, req.body);

    return successResponse(
      res,
      "Category updated successfully",
      { category },
      200
    );
  } catch (error) {
    return handleServiceError(res, next, error);
  }
};

const deleteCategory = async (req, res, next) => {
  try {
    await categoryService.deleteCategory(req.params.id);

    return successResponse(
      res,
      "Category deleted successfully",
      {},
      200
    );
  } catch (error) {
    return handleServiceError(res, next, error);
  }
};

module.exports = {
  getCategories,
  createCategory,
  updateCategory,
  deleteCategory,
};
