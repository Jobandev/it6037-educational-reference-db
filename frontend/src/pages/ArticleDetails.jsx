import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

import api from "../api/axios";
import RoleGuard from "../components/RoleGuard";

const ArticleDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [article, setArticle] = useState(null);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadArticle = async () => {
      try {
        const response = await api.get(`/articles/${id}`);
        setArticle(response.data.data.article);
      } catch (apiError) {
        setError(apiError.response?.data?.message || "Unable to load article");
      } finally {
        setIsLoading(false);
      }
    };

    loadArticle();
  }, [id]);

  const handleDelete = async () => {
    const confirmed = window.confirm("Delete this article?");

    if (!confirmed) {
      return;
    }

    try {
      await api.delete(`/articles/${id}`);
      navigate("/");
    } catch (apiError) {
      setError(apiError.response?.data?.message || "Unable to delete article");
    }
  };

  if (isLoading) {
    return <p className="status-text">Loading article...</p>;
  }

  if (error) {
    return <p className="error-text">{error}</p>;
  }

  return (
    <main className="page">
      <section className="page-header">
        <div>
          <h1>{article.title}</h1>
          <p>{article.category?.name} / {article.type?.name}</p>
        </div>
        <div className="action-row">
          <RoleGuard allowedRoles={["tutor", "admin"]}>
            <Link className="button secondary" to={`/articles/${article._id}/edit`}>
              Edit
            </Link>
          </RoleGuard>
          <RoleGuard allowedRoles={["admin"]}>
            <button type="button" className="button danger" onClick={handleDelete}>
              Delete
            </button>
          </RoleGuard>
        </div>
      </section>

      <section className="section">
        <h2>About</h2>
        <p className="article-body">{article.about}</p>
      </section>

      <section className="section">
        <h2>Metadata</h2>
        <dl className="metadata-list">
          {Object.entries(article.metadata || {}).map(([key, value]) => (
            <div key={key}>
              <dt>{key}</dt>
              <dd>{Array.isArray(value) ? value.join(", ") : String(value)}</dd>
            </div>
          ))}
        </dl>
      </section>
    </main>
  );
};

export default ArticleDetails;
