import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

import api from "../api/axios";

const SearchResults = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const query = new URLSearchParams(location.search).get("q") || "";
  const [searchTerm, setSearchTerm] = useState(query);
  const [articles, setArticles] = useState([]);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadResults = async () => {
      setIsLoading(true);
      setError("");

      try {
        const response = await api.get(`/articles/search?q=${encodeURIComponent(query)}`);
        setArticles(response.data.data.articles);
      } catch (apiError) {
        setError(apiError.response?.data?.message || "Unable to search articles");
      } finally {
        setIsLoading(false);
      }
    };

    loadResults();
    setSearchTerm(query);
  }, [query]);

  const handleSearch = (event) => {
    event.preventDefault();

    if (searchTerm.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchTerm.trim())}`);
    }
  };

  return (
    <main className="page">
      <section className="page-header">
        <div>
          <h1>Search Results</h1>
          <p>Title keyword: {query}</p>
        </div>
      </section>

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

      {error && <p className="error-text">{error}</p>}
      {isLoading ? (
        <p className="status-text">Searching...</p>
      ) : (
        <div className="article-grid">
          {articles.map((article) => (
            <article className="article-card" key={article._id}>
              <h3>{article.title}</h3>
              <p>{article.category?.name} / {article.type?.name}</p>
              <Link className="button secondary" to={`/articles/${article._id}`}>
                View
              </Link>
            </article>
          ))}
        </div>
      )}
    </main>
  );
};

export default SearchResults;
