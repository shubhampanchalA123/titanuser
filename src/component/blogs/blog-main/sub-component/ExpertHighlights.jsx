import React, { useState, useEffect } from "react";
import { ExpertImage1, Ornament1, Ornament2 } from "../../../../assets/images";
import {
  SvgBigArrowLeftIcon,
  SvgBigArrowRightIcon,
  SvgDegreeLongArrowIcon,
} from "../../../../assets/svg-files/SvgFiles";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchExperts } from "../../../../Redux-store/Slices/ExpertHighlightSlice";
import DOMPurify from 'dompurify';

const ExpertHighlights = () => {
  const dispatch = useDispatch();
  const { experts, loading, error } = useSelector((state) => state.expertHighlight);
  const [index, setIndex] = useState(0);
  const ImageBaseUrl = import.meta.env.VITE_IMAGEURL;

  useEffect(() => {
    dispatch(fetchExperts({ page: 1, limit: 5, searchText: "" }))
      .then((response) => console.log("Experts Response:", response.payload))
      .catch((err) => console.log("Experts Error:", err));
  }, [dispatch]);

  const prev = () => setIndex((prev) => (prev - 1 + (experts?.length || 5)) % (experts?.length || 5));
  const next = () => setIndex((prev) => (prev + 1) % (experts?.length || 5));

  // Function to remove HTML tags and format text
  const getPlainText = (html) => {
    if (!html) return "";
    const clean = DOMPurify.sanitize(html, { ALLOWED_TAGS: [] });
    return clean.replace(/\s+/g, ' ').trim();
  };

  // Truncate text by words without breaking HTML structure
  const truncateWords = (text, maxWords) => {
    const plainText = getPlainText(text);
    const words = plainText.trim().split(/\s+/);
    return words.length > maxWords ? words.slice(0, maxWords).join(" ") + "..." : plainText;
  };

  const renderExpertContent = () => {
    if (loading) return <p className="loading-message">Fetching expert highlights...</p>;
    if (error) return <p className="error-message">Failed to load experts. Please try again later.</p>;
    if (!experts?.length) return <p className="no-data-message">No expert highlights available at this time.</p>;

    return (
      <>
        <h2>{truncateWords(experts[index].expertTitle, 7)}</h2>
        <p>{truncateWords(experts[index].description, 55)}</p>
        <div className="arrow-down"></div>
      </>
    );
  };

  return (
    <section className="experthighlights-section">
      <div className="container">
        <div className="expert-highlights">
          <h3 className="title">Expert Highlights</h3>
          <div className="testimonial-card">
            <div className="ornament1-image">
              <img src={Ornament1} alt="Ornament decoration" />
            </div>
            <button className="nav left" onClick={prev} disabled={!experts?.length}>
              <SvgBigArrowLeftIcon />
            </button>
            <div className="bubble">
              {renderExpertContent()}
            </div>
            <button className="nav right" onClick={next} disabled={!experts?.length}>
              <SvgBigArrowRightIcon />
            </button>
            <div className="ornament2-image">
              <img src={Ornament2} alt="Ornament decoration" />
            </div>
          </div>
          <div className="avatars">
            {experts?.length > 0 ? (
              experts.map((t, i) => (
                <img
                  key={i}
                  src={t.user.profileImage ? `${ImageBaseUrl}${t.user.profileImage}` : ExpertImage1}
                  alt={t.user.firstName || "Expert"}
                  className={`avatar ${i === index ? "active" : ""}`}
                  onClick={() => setIndex(i)}
                />
              ))
            ) : (
              <p className="no-data-message">No expert avatars to display.</p>
            )}
          </div>
          <p className="author">
            {experts?.length > 0 ? (
              <strong>{`${experts[index].user.firstName || "Unknown"} ${experts[index].user.lastName || ""}`}</strong>
            ) : (
              <span className="no-data-message">Author not available</span>
            )}
          </p>
          <div className="featured-viewsbtn">
            <Link to="/expert">
              View All
              <span>
                <SvgDegreeLongArrowIcon />
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExpertHighlights;