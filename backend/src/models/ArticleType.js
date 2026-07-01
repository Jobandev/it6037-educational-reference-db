const mongoose = require("mongoose");

const articleTypeSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Article type name is required"],
      trim: true,
    },
    description: {
      type: String,
      trim: true,
      default: "",
    },
  },
  {
    timestamps: true,
    collection: "articleTypes",
  }
);

articleTypeSchema.index(
  { name: 1 },
  {
    unique: true,
    collation: { locale: "en", strength: 2 },
  }
);

module.exports = mongoose.model("ArticleType", articleTypeSchema);
