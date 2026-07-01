import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import api from "../api/axios";

const EditArticle = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [types, setTypes] = useState([]);
  const [formData, setFormData] = useState({
    title: "",
    about: "",
    category: "",
    type: "",
    metadataText: "{}",
  });
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadArticle = async () => {
      try {
        const [articleResponse, categoryResponse, typeResponse] = await Promise.all([
          api.get(`/articles/${id}`),
          api.get("/categories"),
          api.get("/types"),
        ]);

        const article = articleResponse.data.data.article;
        setCategories(categoryResponse.data.data.categories);
        setTypes(typeResponse.data.data.articleTypes);
        setFormData({
          title: article.title,
          about: article.about,
          category: article.category?._id || "",
          type: article.type?._id || "",
          metadataText: JSON.stringify(article.metadata || {}, null, 2),
        });
      } catch (apiError) {
        setError(apiError.response?.data?.message || "Unable to load article");
      } finally {
        setIsLoading(false);
      }
    };

    loadArticle();
  }, [id]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    try {
      const metadata = formData.metadataText.trim()
        ? JSON.parse(formData.metadataText)
        : {};

      await api.put(`/articles/${id}`, {
        title: formData.title,
        about: formData.about,
        category: formData.category,
        type: formData.type,
        metadata,
      });

      navigate(`/articles/${id}`);
    } catch (apiError) {
      setError(apiError.response?.data?.message || apiError.message || "Unable to update article");
    }
  };

  if (isLoading) {
    return <p className="status-text">Loading editor...</p>;
  }

  return (
    <main className="page narrow">
      <section className="page-header">
        <div>
          <h1>Edit Article</h1>
          <p>Update article content and metadata.</p>
        </div>
      </section>

      <form className="form" onSubmit={handleSubmit}>
        <label>
          Title
          <input name="title" value={formData.title} onChange={handleChange} required />
        </label>
        <label>
          Category
          <select name="category" value={formData.category} onChange={handleChange} required>
            <option value="">Select category</option>
            {categories.map((category) => (
              <option key={category._id} value={category._id}>
                {category.name}
              </option>
            ))}
          </select>
        </label>
        <label>
          Type
          <select name="type" value={formData.type} onChange={handleChange} required>
            <option value="">Select type</option>
            {types.map((type) => (
              <option key={type._id} value={type._id}>
                {type.name}
              </option>
            ))}
          </select>
        </label>
        <label>
          About
          <textarea name="about" value={formData.about} onChange={handleChange} required />
        </label>
        <label>
          Metadata JSON
          <textarea
            name="metadataText"
            value={formData.metadataText}
            onChange={handleChange}
            rows="6"
          />
        </label>
        {error && <p className="error-text">{error}</p>}
        <button className="button" type="submit">
          Save Changes
        </button>
      </form>
    </main>
  );
};

export default EditArticle;
