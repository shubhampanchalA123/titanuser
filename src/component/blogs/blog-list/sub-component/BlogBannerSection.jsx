import React, { useState, useEffect, useRef, useCallback } from "react";
import { BlogBannerImage } from "../../../../assets/images";
import { SvgSearchIcon } from "../../../../assets/svg-files/SvgFiles";
import { useDispatch, useSelector } from "react-redux";
import { setSearchText } from "../../../../Redux-store/Slices/FeaturedBlogeStorySlice";

const BlogBannerSection = () => {
  const dispatch = useDispatch();
  const { searchText } = useSelector((state) => state.featuredStories);
  const [localSearch, setLocalSearch] = useState(searchText || "");
  const timeoutRef = useRef(null);

  const handleSearchChange = useCallback((e) => {
    const value = e.target.value;
    setLocalSearch(value);
    clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => {
      dispatch(setSearchText(value));
    }, 1000);
  }, [dispatch]);

  useEffect(() => {
    setLocalSearch(searchText);
  }, [searchText]);

  return (
    <section
      className="blogbanner-section"
      style={{ backgroundImage: `url(${BlogBannerImage})` }}
    >
      <div className="container">
        <div className="banner-heading">
          <h1>
            Explore the <span>Future</span> story with titan
          </h1>
          <p>Success stories of users who have benefitted from Titan Ideas</p>
          <div className="authsearch-field">
            <input
              type="text"
              value={localSearch}
              onChange={handleSearchChange}
              placeholder="Search Topics"
            />
            <span>
              <SvgSearchIcon />
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BlogBannerSection;
