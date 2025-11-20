import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { SvgDegreeLongArrowIcon } from "../../../../assets/svg-files/SvgFiles";
import { useSelector, useDispatch } from "react-redux";
import { fetchFeaturedStories } from "../../../../Redux-store/Slices/FeaturedBlogeStorySlice";
import DOMPurify from 'dompurify';

const FeaturedStory = () => {
  const dispatch = useDispatch();
  const featuredStories = useSelector((state) => state.featuredStories || {});
  const { stories, loading, error, totalPages } = featuredStories;
  const [page, setPage] = useState(1);
  const IMAGEURL = import.meta.env.VITE_IMAGEURL;

  // ✅ Strip HTML tags and limit words
  const getPlainText = (html, wordLimit = 20) => {
    if (!html) return "";
    // Strip HTML tags first
    const cleanText = DOMPurify.sanitize(html, { ALLOWED_TAGS: [] });
    // Then limit words
    const words = cleanText.trim().split(/\s+/);
    return words.slice(0, wordLimit).join(" ") + (words.length > wordLimit ? "..." : "");
  };

  useEffect(() => {
    dispatch(fetchFeaturedStories({ page, limit: 6 }));
  }, [dispatch, page]);

  const handlePageChange = (newPage) => {
    setPage(newPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (loading) {
    return (
      <section className="featuredstory-section">
        <div className="container">
          <div className="top-heading">
            <h3>Featured Stories</h3>
          </div>
          <div className="loading-spinner">Loading...</div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="featuredstory-section">
        <div className="container">
          <div className="top-heading">
            <h3>Featured Stories</h3>
          </div>
          <div className="error-message">
            Error: {typeof error === "string" ? error : error.message || "Failed to load stories"}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="featuredstory-section">
      <div className="container">
        <div className="top-heading">
          <h3>Featured Stories</h3>
        </div>

        <div className="featured-list">
          {stories?.length > 0 ? (
            <ul>
              {stories.map((item) => (
                <li key={item.id}>
                  <div className="featured-card">
                    <div className="featured-image">
                      <span
                        style={{ 
                          backgroundImage: `url(${IMAGEURL + item.blogImage})`,
                          backgroundSize: 'cover',
                          backgroundPosition: 'center'
                        }}
                        onError={(e) => {
                          e.target.style.backgroundImage = 'url(/fallback-image.jpg)';
                        }}
                      ></span>
                    </div>
                    <div className="featured-descption">
                      <h6>{item.authorName}</h6>
                      <h3>{getPlainText(item.blogTitle, 5)}</h3>
                      <p>{getPlainText(item.description, 25)}</p>
                      <Link 
                        to={`/blog-detail/${item.id}`} 
                        className="read-more-link"
                        aria-label={`Read more about ${item.blogTitle}`}
                      >
                        Read more
                      </Link>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <div className="no-stories-message">
              No active blogs found at the moment.
            </div>
          )}
        </div>

      

        <div className="featured-viewsbtn">
          <Link 
            to="/blog-list" 
            className="view-all-link"
            aria-label="View all featured stories"
          >
            View All
            <span className="arrow-icon">
              <SvgDegreeLongArrowIcon />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedStory;