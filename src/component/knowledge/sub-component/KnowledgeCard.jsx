import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Api from "../../../Apis/Api";
import noDataImg from "../../../assets/images/nofaq.png"; // fallback image

// ✅ Utility function to truncate by words
const truncateText = (text, wordLimit = 30) => {
  if (!text) return "";
  const words = text.split(" ");
  if (words.length <= wordLimit) return text;
  return words.slice(0, wordLimit).join(" ") + "...";
};

const KnowledgeCard = () => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchArticles = async () => {
      try {
        const res = await Api.getWithtoken("knowledge-base/get-active-articles");
        if (res?.status && Array.isArray(res?.data)) {
          setArticles(res.data);
        }
      } catch (err) {
        console.error("Error fetching knowledge base articles:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchArticles();
  }, []);

  if (loading) return <p>Loading Knowledge Base...</p>;

  if (!articles.length) {
    return (
      <div className="no-data">
        <div className="no-data-content">
          <img src={noDataImg} alt="No Knowledge Base" className="no-data-img" />
          <h3>No Knowledge Base Articles Available</h3>
          <p>We’re working on updating our knowledge base. Please check back soon!</p>
        </div>
      </div>
    );
  }

  return (
    <section className="knowledge-section">
      <div className="container">
        <div className="knowledge-main">
          <div className="top-heading">
            <h3>Knowledge Base</h3>
            <p>Articles and tutorials on common issues and platform Features</p>
          </div>
          <div className="knowledge-list">
            <ul>
              {articles.map((article) => (
                <li key={article.id}>
                  <div className="card knowledge-crd">
                    <h4>{article.title}</h4>
                    <p>{truncateText(article.content, 30)}</p> {/* 👈 Word limit applied */}
                    <Link to={`/KnowledgePageDetails/${article.id}`}>Read more</Link>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default KnowledgeCard;
