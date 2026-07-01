import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import api from "../api/axios";
import RoleGuard from "../components/RoleGuard";

const Dashboard = () => {
  const navigate = useNavigate();
  const [articles, setArticles] = useState([]);
  const [categories, setCategories] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        const [articleResponse, categoryResponse] = await Promise.all([
          api.get("/articles"),
          api.get("/categories"),
        ]);

        setArticles(articleResponse.data.data.articles);
        setCategories(categoryResponse.data.data.categories);
      } catch (apiError) {
        setError(apiError.response?.data?.message || "Unable to load dashboard");
      } finally {
        setIsLoading(false);
      }
    };

    loadDashboard();
  }, []);

  const handleSearch = (event) => {
    event.preventDefault();
    const query = searchTerm.trim();

    if (query) {
      navigate(`/search?q=${encodeURIComponent(query)}`);
    }
  };

  if (isLoading) {
    return <p className="status-text">Loading dashboard...</p>;
  }

  return (
    <main className="page">
      <section className="page-header">
        <div>
          <h1>Dashboard</h1>
          <p>Browse articles by category or search by title.</p>
        </div>
      </section>

      {error && <p className="error-text">{error}</p>}

      <form className="search-row" onSubmit={handleSearch}>
        <input
          type="search"
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
          placeholder="Search article titles"
        />
        <button type="submit" className="button">
          Search
        </button>
      </form>

      <section className="section">
        <h2>Categories</h2>
        <div className="category-list">
          {categories.map((category) => (
            <Link key={category._id} className="category-link" to={`/categories/${category._id}`}>
              {category.name}
            </Link>
          ))}
        </div>
      </section>

      <section className="section">
        <h2>All Articles</h2>
        <div className="article-grid">
          {articles.map((article) => (
            <article className="article-card" key={article._id}>
              <div>
                <h3>{article.title}</h3>
                <p>{article.category?.name} / {article.type?.name}</p>
              </div>
              <div className="card-actions">
                <Link className="button secondary" to={`/articles/${article._id}`}>
                  View
                </Link>
                <RoleGuard allowedRoles={["tutor", "admin"]}>
                  <Link className="button secondary" to={`/articles/${article._id}/edit`}>
                    Edit
                  </Link>
                </RoleGuard>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
};

export default Dashboard;
