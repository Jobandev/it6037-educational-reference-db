const mongoose = require("mongoose");

const articleSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Article title is required"],
      trim: true,
      minlength: [2, "Article title must be at least 2 characters"],
      maxlength: [150, "Article title cannot exceed 150 characters"],
    },
    about: {
      type: String,
      required: [true, "Article content is required"],
      trim: true,
    },
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      required: [true, "Article category is required"],
    },
    type: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "ArticleType",
      required: [true, "Article type is required"],
    },
    metadata: {
      type: mongoose.Schema.Types.Mixed,
      default: {},
      validate: {
        validator(value) {
          return (
            value === undefined ||
            value === null ||
            (typeof value === "object" && !Array.isArray(value))
          );
        },
        message: "Article metadata must be an object",
      },
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    updatedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
  },
  {
    timestamps: true,
  }
);

articleSchema.index({ title: 1 });
articleSchema.index({ category: 1 });
articleSchema.index({ type: 1 });

module.exports = mongoose.model("Article", articleSchema);
