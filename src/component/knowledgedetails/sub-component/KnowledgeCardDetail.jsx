import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import Api from "../../../Apis/Api";
import noDataImg from "../../../assets/images/nofaq.png";

const KnowledgeSingle = () => {
  const { articleId } = useParams(); // URL se ID
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchArticle = async () => {
      try {
        const res = await Api.getWithtoken(`knowledge-base/get-articles/${articleId}`);
        if (res?.status && res?.data) {
          setArticle(res.data); // ✅ inner "data" set karna hai
        }
      } catch (err) {
        console.error("Error fetching article details:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchArticle();
  }, [articleId]);

  if (loading) return <p>Loading article...</p>;

  if (!article) {
    return (
      <div className="no-data">
        <div className="no-data-content">
          <img src={noDataImg} alt="No Article Found" className="no-data-img" />
          <h3>Article Not Found</h3>
          <p>The article you are looking for doesn’t exist or has been removed.</p>
          <Link to="/knowledge" className="btn-back">← Back to Knowledge Base</Link>
        </div>
      </div>
    );
  }

  return (
    <section className="knowledge-detail-section">
      <div className="container">
        <div className="knowledge-main">
          <div className="top-heading">
            <h3>Knowledge Base</h3>
            <p>Articles and tutorials on common issues and platform Features</p>
          </div>
          <div className="knowledge-detail">
            <h2>{article.title}</h2>
            <div className="article-meta">
              <span>Created: {new Date(article.createdAt).toLocaleDateString()}</span>
              <span>Last Updated: {new Date(article.updatedAt).toLocaleDateString()}</span>
              <span>Status: {article.isActive ? "Active ✅" : "Inactive ❌"}</span>
            </div>
            <div className="article-content">
              <p>{article.content}</p>
            </div>
            <Link to="/knowledge" className="btn-back">← Back to Knowledge Base</Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default KnowledgeSingle;
