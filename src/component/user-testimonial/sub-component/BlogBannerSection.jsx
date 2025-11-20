import React, { useState, useCallback, useRef, useEffect } from "react";
import { BlogBannerImage } from "../../../assets/images";
import { SvgSearchIcon } from "../../../assets/svg-files/SvgFiles";
import { useDispatch, useSelector } from "react-redux";
import { setSearchText } from "../../../Redux-store/Slices/TestimonialSlice";

const BlogBannerSection = () => {
  const dispatch = useDispatch();
  const { searchText: reduxSearchText } = useSelector((state) => state.testimonialdata);
  const [localSearchText, setLocalSearchText] = useState(reduxSearchText || "");
  const timeoutRef = useRef(null);

  const handleSearchChange = useCallback((e) => {
    const value = e.target.value;
    setLocalSearchText(value); // Real-time update in input
    clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => {
      dispatch(setSearchText(value)); // Dispatch after 2 seconds
    }, 1000);
  }, [dispatch]);

  useEffect(() => {
    setLocalSearchText(reduxSearchText); // Sync with Redux on mount or change
  }, [reduxSearchText]);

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
              value={localSearchText}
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