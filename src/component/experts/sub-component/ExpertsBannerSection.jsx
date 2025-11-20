import React, { useState, useEffect, useRef, useCallback } from "react";
import { SvgSearchIcon } from "../../../assets/svg-files/SvgFiles";
import { BlogBannerImage } from "../../../assets/images";
import { useDispatch, useSelector } from "react-redux";
import { setSearchText } from "../../../Redux-store/Slices/ExpertHighlightSlice";

const ExpertsBannerSection = () => {
  const dispatch = useDispatch();
  const { searchText } = useSelector((state) => state.expertHighlight);
  const [localSearch, setLocalSearch] = useState(searchText || "");
  const timeoutRef = useRef(null);

  const handleSearchChange = useCallback((e) => {
    const value = e.target.value;
    setLocalSearch(value);
    clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => {
      dispatch(setSearchText(value));
    }, 1000);  // Debounce 1 sec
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
            <span><SvgSearchIcon /></span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExpertsBannerSection;
