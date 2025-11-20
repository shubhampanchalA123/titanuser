import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { fetchFeaturedStories, setCurrentPage } from "../../../../Redux-store/Slices/FeaturedBlogeStorySlice";
import Pagination from "../../../../helper/Pagination";
import DOMPurify from 'dompurify';

const FeaturedStory = () => {
  const dispatch = useDispatch();
  const { stories, totalPages, currentPage, loading, error, searchText } = useSelector((state) => state.featuredStories);
  const IMAGEURL = import.meta.env.VITE_IMAGEURL;

  useEffect(() => {
    dispatch(fetchFeaturedStories({ page: currentPage || 1, limit: 6, searchText }));
  }, [dispatch, currentPage, searchText]);

  const handlePageChange = (newPage) => {
    dispatch(setCurrentPage(newPage));
    window.scrollTo(0, 0);
  };

  // Utility to safely strip HTML tags
  const getPlainText = (html) => {
    if (!html) return "";
    return DOMPurify.sanitize(html, { ALLOWED_TAGS: [] });
  };

  if (loading) {
    return (
      <section className="featuredstory-section">
        <div className="container">
          <div className="top-heading"><h3>Featured Stories</h3></div>
          <div>Loading...</div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="featuredstory-section">
        <div className="container">
          <div className="top-heading"><h3>Featured Stories</h3></div>
          <div>Error: {typeof error === "string" ? error : error.message || "Failed to load stories"}</div>
        </div>
      </section>
    );
  }

  return (
    <section className="featuredstory-section">
      <div className="container">
        <div className="top-heading"><h3>Featured</h3></div>
        <div className="featured-list">
          <ul>
            {stories?.length > 0 ? (
              stories.map((item, index) => (
                <li key={index}>
                  <div className="featured-card">
                    <div className="featured-image">
                      <span style={{ backgroundImage: `url(${IMAGEURL + item.blogImage})` }}></span>
                    </div>
                    <div className="featured-descption">
                      <h6>{item.authorName}</h6>
                      <h3>{getPlainText(item.blogTitle)}</h3>
                      <p>{getPlainText(item.description)}</p>
                      <Link to={`/blog-detail/${item.id}`}>Read more</Link>
                    </div>
                  </div>
                </li>
              ))
            ) : (
              <li>No active blogs found at the moment.</li>
            )}
          </ul>
        </div>

        {totalPages > 1 && (
          <Pagination
            totalPages={totalPages}
            currentPage={currentPage}
            onPageChange={handlePageChange}
          />
        )}
      </div>
    </section>
  );
};

export default FeaturedStory;