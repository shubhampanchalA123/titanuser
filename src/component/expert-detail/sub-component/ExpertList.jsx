import React from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import DOMPurify from 'dompurify';
import { ExpertImage1 } from "../../../assets/images";

const ExpertList = () => {
  const { experts, loading, error } = useSelector(
    (state) => state.expertHighlight
  );

  // 🧠 Utility to truncate text by word count (with HTML tag removal)
  const truncateWords = (html, maxWords) => {
    if (!html) return "";
    // First remove HTML tags
    const cleanText = DOMPurify.sanitize(html, { ALLOWED_TAGS: [] });
    // Then apply word limit
    const words = cleanText.trim().split(/\s+/);
    return words.length > maxWords
      ? words.slice(0, maxWords).join(" ") + "..."
      : cleanText;
  };

  return (
    <section className="expertlist-section">
      <div className="container">
        {loading && <div>Loading...</div>}
        {error && (
          <div>
            Error: {typeof error === "string" ? error : "Something went wrong!"}
          </div>
        )}
        {!loading && !error && (
          <div className="expertlist-list">
            <h1 className="releated-headline">Related Experts ...</h1>
            <ul>
              {experts && experts.length > 0 ? (
                experts.slice(0, 3).map((item) => (
                  <li key={item.id}>
                    <Link
                      to={`/expert-detail/${item.id}`}
                      className="expertlist-card"
                    >
                      <div className="expertlist-description">
                        <h3>{truncateWords(item.expertTitle, 7)}</h3>
                        <p>{truncateWords(item.description, 25)}</p>
                        <div className="expertlist-arrow"></div>
                      </div>
                      <div className="expertlist-image">
                        <span
                          style={{
                            backgroundImage: `url(${
                              item.user?.profileImage
                                ? import.meta.env.VITE_IMAGEURL +
                                  item.user.profileImage
                                : ExpertImage1
                            })`,
                          }}
                        ></span>
                        <h3>{item.user?.firstName || "Unknown"}</h3>
                      </div>
                    </Link>
                  </li>
                ))
              ) : (
                <li>No active experts found.</li>
              )}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
};

export default ExpertList;