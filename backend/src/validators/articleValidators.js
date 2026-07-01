const mongoose = require("mongoose");
const { body } = require("express-validator");

const isValidObject = (value) => {
  return value !== null && typeof value === "object" && !Array.isArray(value);
};

const validateObjectId = (fieldLabel) => {
  return (value) => {
    if (!mongoose.Types.ObjectId.isValid(value)) {
      throw new Error(`${fieldLabel} must be a valid MongoDB ObjectId`);
    }

    return true;
  };
};

const validateMetadata = (value) => {
  if (!isValidObject(value)) {
    throw new Error("Metadata must be an object");
  }

  return true;
};

const createArticleValidator = [
  body("title")
    .trim()
    .notEmpty()
    .withMessage("Title is required")
    .bail()
    .isLength({ min: 2, max: 150 })
    .withMessage("Title must be between 2 and 150 characters"),
  body("about")
    .trim()
    .notEmpty()
    .withMessage("About is required"),
  body("category")
    .notEmpty()
    .withMessage("Category is required")
    .bail()
    .custom(validateObjectId("Category")),
  body("type")
    .notEmpty()
    .withMessage("Article type is required")
    .bail()
    .custom(validateObjectId("Article type")),
  body("metadata")
    .optional()
    .custom(validateMetadata),
];

const updateArticleValidator = [
  body("title")
    .optional()
    .trim()
    .isLength({ min: 2, max: 150 })
    .withMessage("Title must be between 2 and 150 characters"),
  body("about")
    .optional()
    .trim(),
  body("category")
    .optional()
    .custom(validateObjectId("Category")),
  body("type")
    .optional()
    .custom(validateObjectId("Article type")),
  body("metadata")
    .optional()
    .custom(validateMetadata),
];

module.exports = {
  createArticleValidator,
  updateArticleValidator,
};
