const mongoose = require("mongoose");

const Article = require("../models/Article");
const ArticleType = require("../models/ArticleType");

const createServiceError = (message, statusCode) => {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
};

const normalizeName = (name) => name.trim();

const ensureValidId = (id) => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw createServiceError("Article type id is invalid", 400);
  }
};

const findByName = (name, excludedId = null) => {
  const query = { name };

  if (excludedId) {
    query._id = { $ne: excludedId };
  }

  return ArticleType.findOne(query)
    .collation({ locale: "en", strength: 2 })
    .lean();
};

const getArticleTypes = async () => {
  return ArticleType.find({})
    .sort({ name: 1 })
    .collation({ locale: "en", strength: 2 })
    .lean();
};

const createArticleType = async ({ name, description = "" }) => {
  const normalizedName = normalizeName(name);
  const existingType = await findByName(normalizedName);

  if (existingType) {
    throw createServiceError("Article type name already exists", 409);
  }

  return ArticleType.create({
    name: normalizedName,
    description,
  });
};

const updateArticleType = async (id, { name, description }) => {
  ensureValidId(id);

  const articleType = await ArticleType.findById(id);

  if (!articleType) {
    throw createServiceError("Article type not found", 404);
  }

  if (name !== undefined) {
    const normalizedName = normalizeName(name);
    const existingType = await findByName(normalizedName, id);

    if (existingType) {
      throw createServiceError("Article type name already exists", 409);
    }

    articleType.name = normalizedName;
  }

  if (description !== undefined) {
    articleType.description = description;
  }

  return articleType.save();
};

const deleteArticleType = async (id) => {
  ensureValidId(id);

  const articleType = await ArticleType.findById(id);

  if (!articleType) {
    throw createServiceError("Article type not found", 404);
  }

  const articleUsingType = await Article.exists({ type: id });

  if (articleUsingType) {
    throw createServiceError("Article type is used by one or more articles", 409);
  }

  await articleType.deleteOne();
};

module.exports = {
  getArticleTypes,
  createArticleType,
  updateArticleType,
  deleteArticleType,
};
