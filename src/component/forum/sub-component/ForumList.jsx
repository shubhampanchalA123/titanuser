import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { fetchDomains, resetDomains } from "../../../Redux-store/Slices/AllDomainsSlice";
import {
  DiscEducation,
  DiscFinance,
  Dischealth,
  DiscMarking,
  DiscTechnology,
} from "../../../assets/images";
import { SvgSearchIcon } from "../../../assets/svg-files/SvgFiles";
import Pagination from "../../../helper/Pagination";
import { setSelectedDomainId } from "../../../Redux-store/Slices/SearchSlice";
import { useNavigate } from "react-router-dom";

const ForumList = ({ refProp }) => {
  const dispatch = useDispatch();
  const { domains, loading, error, totalPages, totalItems } = useSelector(
    (state) => state.domains
  );

  const [searchTerm, setSearchTerm] = useState("");
  const [page, setPage] = useState(1); // Local state for pagination
  const limit = 10; // Set limit per page
  const navigate = useNavigate();
  // Log state for debugging
  console.log("ForumList State:", { page, totalPages, totalItems, domains, loading, error });

  // Reset state and fetch initial paginated data on mount
  useEffect(() => {
    console.log("Mount: Resetting domains and fetching page 1");
    dispatch(resetDomains());
    dispatch(fetchDomains({ page: 1, limit, search: searchTerm }));
  }, [dispatch]);

  // Fetch domains when page or searchTerm changes
  useEffect(() => {
    console.log("Fetching with params:", { page, limit, search: searchTerm });
    dispatch(fetchDomains({ page, limit, search: searchTerm }));
  }, [dispatch, page, searchTerm]);

  // Handle search input change
  const handleSearch = (e) => {
    const newSearchTerm = e.target.value;
    console.log("Search term changed:", newSearchTerm);
    setSearchTerm(newSearchTerm);
    setPage(1); // Reset to page 1 on search
  };

  // Handle page change
  const handlePageChange = (newPage) => {
    console.log("Page change requested:", newPage);
    setPage(newPage);
  };

  const handleDomainChange = (id) => {
    console.log("this is doman id", id)
    dispatch(setSelectedDomainId(id))
    navigate("/home")
  }

  const truncateWords = (text, maxWords) => {
    if (!text) return "";
    const words = text.trim().split(/\s+/);
    return words.length > maxWords ? words.slice(0, maxWords).join(" ") + "..." : text;
  };



  const IMAGEURL = import.meta.env.VITE_IMAGEURL;

  return (
    <section ref={refProp} className="forumlist-section">
      <div className="container">
        <div className="top-heading">
          <h6>Discover our forums</h6>
          <h3>Explore our Diverse Industry Domains</h3>
          <div className="authsearch-field">
            <input
              type="text"
              value={searchTerm}
              onChange={handleSearch}
              placeholder="Search Topics"
            />
            <span>
              <SvgSearchIcon />
            </span>
          </div>
        </div>
        {loading && <p>Loading domains...</p>}
        {error && <p>Error: {error}</p>}
        {!loading && domains.length === 0 && !error && <p>No domains found.</p>}
        {!loading && domains.length > 0 && (
          <div className="discover-list mt-50">
            <ul>
              {domains.map((item) => (
                <li key={item.id}>
                  <a className="discover-card" onClick={() => handleDomainChange(item.id)}>
                    <div className="disc-image">
                      <img
                        src={IMAGEURL + item?.domainIcon}
                        alt={item?.domainTitle}
                        onError={(e) => (e.target.src = DiscTechnology)}
                      />
                    </div>
                    <h4>{item?.domainTitle}</h4>
                    <p>
                      {item?.description
                        ? truncateWords(item.description, 20)
                        : "No description available."}
                    </p>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
        {totalPages > 0 && (
          <Pagination
            currentPage={page}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        )}
      </div>
    </section>
  );
};

export default ForumList;