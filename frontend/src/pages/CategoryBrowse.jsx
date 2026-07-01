import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import api from "../api/axios";

const CategoryBrowse = () => {
  const { categoryId } = useParams();
  const [articles, setArticles] = useState([]);
  const [categoryName, setCategoryName] = useState("Category");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadCategory = async () => {
      try {
        const [articleResponse, categoryResponse] = await Promise.all([
          api.get(`/articles/category/${categoryId}`),
          api.get("/categories"),
        ]);

        const category = categoryResponse.data.data.categories.find(
          (item) => item._id === categoryId
        );

        setCategoryName(category?.name || "Category");
        setArticles(articleResponse.data.data.articles);
      } catch (apiError) {
        setError(apiError.response?.data?.message || "Unable to load category");
      } finally {
        setIsLoading(false);
      }
    };

    loadCategory();
  }, [categoryId]);

  if (isLoading) {
    return <p className="status-text">Loading category...</p>;
  }

  return (
    <main className="page">
      <section className="page-header">
        <div>
          <h1>{categoryName}</h1>
          <p>{articles.length} articles</p>
        </div>
      </section>

      {error && <p className="error-text">{error}</p>}

      <div className="article-grid">
        {articles.map((article) => (
          <article className="article-card" key={article._id}>
            <h3>{article.title}</h3>
            <p>{article.type?.name}</p>
            <Link className="button secondary" to={`/articles/${article._id}`}>
              View
            </Link>
          </article>
        ))}
      </div>
    </main>
  );
};

export default CategoryBrowse;
