import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import api from "../api/axios";

const AddArticle = () => {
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

  useEffect(() => {
    const loadOptions = async () => {
      const [categoryResponse, typeResponse] = await Promise.all([
        api.get("/categories"),
        api.get("/types"),
      ]);

      setCategories(categoryResponse.data.data.categories);
      setTypes(typeResponse.data.data.articleTypes);
    };

    loadOptions();
  }, []);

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

      const response = await api.post("/articles", {
        title: formData.title,
        about: formData.about,
        category: formData.category,
        type: formData.type,
        metadata,
      });

      navigate(`/articles/${response.data.data.article._id}`);
    } catch (apiError) {
      setError(apiError.response?.data?.message || apiError.message || "Unable to create article");
    }
  };

  return (
    <main className="page narrow">
      <section className="page-header">
        <div>
          <h1>Add Article</h1>
          <p>Create a new educational reference article.</p>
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
          Create Article
        </button>
      </form>
    </main>
  );
};

export default AddArticle;
