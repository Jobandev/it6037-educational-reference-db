const mongoose = require("mongoose");

const Article = require("../models/Article");
const Category = require("../models/Category");

const createServiceError = (message, statusCode) => {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
};

const normalizeName = (name) => name.trim();

const ensureValidId = (id) => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw createServiceError("Invalid category id", 400);
  }
};

const findByName = (name, excludedId = null) => {
  const query = { name };

  if (excludedId) {
    query._id = { $ne: excludedId };
  }

  return Category.findOne(query)
    .collation({ locale: "en", strength: 2 })
    .lean();
};

const getCategories = async () => {
  return Category.find({})
    .sort({ name: 1 })
    .collation({ locale: "en", strength: 2 })
    .lean();
};

const createCategory = async ({ name, description = "" }) => {
  const normalizedName = normalizeName(name);
  const existingCategory = await findByName(normalizedName);

  if (existingCategory) {
    throw createServiceError("Category name already exists", 409);
  }

  return Category.create({
    name: normalizedName,
    description,
  });
};

const updateCategory = async (id, { name, description }) => {
  ensureValidId(id);

  const category = await Category.findById(id);

  if (!category) {
    throw createServiceError("Category not found", 404);
  }

  if (name !== undefined) {
    const normalizedName = normalizeName(name);
    const existingCategory = await findByName(normalizedName, id);

    if (existingCategory) {
      throw createServiceError("Category name already exists", 409);
    }

    category.name = normalizedName;
  }

  if (description !== undefined) {
    category.description = description;
  }

  return category.save();
};

const deleteCategory = async (id) => {
  ensureValidId(id);

  const category = await Category.findById(id);

  if (!category) {
    throw createServiceError("Category not found", 404);
  }

  const articleUsingCategory = await Article.exists({ category: id });

  if (articleUsingCategory) {
    throw createServiceError("Category is used by one or more articles", 409);
  }

  await category.deleteOne();
};

module.exports = {
  getCategories,
  createCategory,
  updateCategory,
  deleteCategory,
};
