const mongoose = require("mongoose");

const Article = require("../models/Article");
const ArticleType = require("../models/ArticleType");
const Category = require("../models/Category");

const populateOptions = [
  { path: "category", select: "name description" },
  { path: "type", select: "name description" },
  { path: "createdBy", select: "name email role" },
  { path: "updatedBy", select: "name email role" },
];

const createServiceError = (message, statusCode) => {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
};

const ensureValidObjectId = (id, label) => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw createServiceError(`${label} is invalid`, 400);
  }
};

const escapeRegex = (value) => {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
};

const populateArticleQuery = (query) => {
  return query.populate(populateOptions);
};

const getPopulatedArticleById = async (id) => {
  return populateArticleQuery(Article.findById(id)).lean();
};

const ensureCategoryExists = async (categoryId) => {
  ensureValidObjectId(categoryId, "Category id");

  const categoryExists = await Category.exists({ _id: categoryId });

  if (!categoryExists) {
    throw createServiceError("Category not found", 404);
  }
};

const ensureArticleTypeExists = async (typeId) => {
  ensureValidObjectId(typeId, "Article type id");

  const articleTypeExists = await ArticleType.exists({ _id: typeId });

  if (!articleTypeExists) {
    throw createServiceError("Article type not found", 404);
  }
};

const getAllArticles = async () => {
  return populateArticleQuery(
    Article.find({})
      .sort({ title: 1 })
      .collation({ locale: "en", strength: 2 })
  ).lean();
};

const getArticleById = async (id) => {
  ensureValidObjectId(id, "Article id");

  const article = await getPopulatedArticleById(id);

  if (!article) {
    throw createServiceError("Article not found", 404);
  }

  return article;
};

const searchArticlesByTitle = async (query) => {
  const keyword = query ? query.trim() : "";

  if (!keyword) {
    throw createServiceError("Search query is required", 400);
  }

  return populateArticleQuery(
    Article.find({
      title: { $regex: escapeRegex(keyword), $options: "i" },
    })
      .sort({ title: 1 })
      .collation({ locale: "en", strength: 2 })
  ).lean();
};

const getArticlesByCategory = async (categoryId) => {
  await ensureCategoryExists(categoryId);

  return populateArticleQuery(
    Article.find({ category: categoryId })
      .sort({ title: 1 })
      .collation({ locale: "en", strength: 2 })
  ).lean();
};

const createArticle = async (data, userId) => {
  await ensureCategoryExists(data.category);
  await ensureArticleTypeExists(data.type);

  const article = await Article.create({
    title: data.title,
    about: data.about,
    category: data.category,
    type: data.type,
    metadata: data.metadata || {},
    createdBy: userId,
    updatedBy: userId,
  });

  return getPopulatedArticleById(article._id);
};

const updateArticle = async (id, data, userId) => {
  ensureValidObjectId(id, "Article id");

  const article = await Article.findById(id);

  if (!article) {
    throw createServiceError("Article not found", 404);
  }

  if (data.category !== undefined) {
    await ensureCategoryExists(data.category);
    article.category = data.category;
  }

  if (data.type !== undefined) {
    await ensureArticleTypeExists(data.type);
    article.type = data.type;
  }

  if (data.title !== undefined) {
    article.title = data.title;
  }

  if (data.about !== undefined) {
    article.about = data.about;
  }

  if (data.metadata !== undefined) {
    article.metadata = data.metadata;
  }

  article.updatedBy = userId;

  await article.save();

  return getPopulatedArticleById(article._id);
};

const deleteArticle = async (id) => {
  ensureValidObjectId(id, "Article id");

  const article = await Article.findById(id);

  if (!article) {
    throw createServiceError("Article not found", 404);
  }

  await article.deleteOne();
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
