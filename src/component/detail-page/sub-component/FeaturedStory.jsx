import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import DOMPurify from 'dompurify';

const FeaturedStory = () => {
  const featuredStories = useSelector((state) => state.featuredStories || {});
  const { stories, loading, error } = featuredStories;
  const [threeStories, setThreeStories] = useState([]);
  const IMAGEURL = import.meta.env.VITE_IMAGEURL;

  // Only add HTML tag stripping - keep word limit functionality same
  const limitWords = (html, limit = 20) => {
    if (!html) return "";
    // First remove HTML tags
    const cleanText = DOMPurify.sanitize(html, { ALLOWED_TAGS: [] });
    // Then apply original word limit logic
    const words = cleanText.trim().split(" ");
    return words.slice(0, limit).join(" ") + (words.length > limit ? "..." : "");
  };

  useEffect(() => {
    if (stories && stories.length > 0) {
      setThreeStories(stories.slice(0, 3));
    }
  }, [stories]);

  if (loading) {
    return (
      <div className="container">
        <p>Loading...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container">
        <p>Error: {typeof error === "string" ? error : error.message || "Failed to load stories"}</p>
      </div>
    );
  }

  return (
    <section className="featuredstory-section">
      <div className="container">
        <div className="featured-list">
          <h3 className="releated-headline"> Related Blogs ...</h3>
          <ul>
            {threeStories.map((item, index) => (
              <li key={index}>
                <div className="featured-card">
                  <div className="featured-image">
                    <span
                      style={{ backgroundImage: `url(${IMAGEURL + item.blogImage})` }}
                    ></span>
                  </div>
                  <div className="featured-descption">
                    <h6>{item.authorName}</h6>
                    <h3>{limitWords(item.blogTitle, 5)}</h3>
                    <p>{limitWords(item.description, 25)}</p>
                    <Link to={`/blog-detail/${item.id}`}>Read more</Link>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default FeaturedStory;