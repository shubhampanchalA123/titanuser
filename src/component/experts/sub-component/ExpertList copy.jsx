import React, { useEffect, useMemo, memo } from "react";
import { Link } from "react-router-dom";
import Pagination from "../../../helper/Pagination";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchExperts,
  setCurrentPage,
} from "../../../Redux-store/Slices/ExpertHighlightSlice";
import { ExpertImage1 } from "../../../assets/images";
import DOMPurify from 'dompurify';

// Utility function moved outside component to prevent recreation on each render
const getPlainText = (html, maxWords) => {
  if (!html) return "";
  const cleanText = DOMPurify.sanitize(html, { ALLOWED_TAGS: [] });
  const words = cleanText.trim().split(/\s+/);
  return words.length > maxWords
    ? words.slice(0, maxWords).join(" ") + "..."
    : cleanText;
};

// Memoized expert card component for better performance
const ExpertCard = memo(({ item }) => (
  <Link
    to={`/expert-detail/${item.id}`}
    className="expertlist-card"
  >
    <div className="expertlist-description">
      <h3>{getPlainText(item.expertTitle, 7)}</h3>
      <p>{getPlainText(item.description, 25)}</p>
      <div className="expertlist-arrow"></div>
    </div>
    <div className="expertlist-image">
      <span
        style={{
          backgroundImage: `url(${
            item.user?.profileImage
              ? import.meta.env.VITE_IMAGEURL + item.user.profileImage
              : ExpertImage1
          })`,
        }}
      ></span>
      <h3>{item.user?.firstName || "Unknown"}</h3>
    </div>
  </Link>
));

const ExpertList = () => {
  const dispatch = useDispatch();
  const {
    experts,
    totalPages,
    currentPage,
    loading,
    error,
    searchText,
  } = useSelector((state) => state.expertHighlight);

  useEffect(() => {
    const fetchData = async () => {
      try {
        await dispatch(fetchExperts({ page: currentPage, limit: 6, searchText }));
      } catch (err) {
        console.error('Failed to fetch experts:', err);
      }
    };
    fetchData();
  }, [dispatch, currentPage, searchText]);

  const handlePageChange = (page) => {
    dispatch(setCurrentPage(page));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Memoize the expert list to prevent unnecessary re-renders
  const expertsList = useMemo(() => (
    <ul>
      {experts.length > 0 ? (
        experts.map((item) => (
          <li key={item.id}>
            <ExpertCard item={item} />
          </li>
        ))
      ) : (
        <li className="no-experts">No active experts found.</li>
      )}
    </ul>
  ), [experts]);

  return (
    <section className="expertlist-section">
      <div className="container">
        <div className="top-heading">
          <h3>Expert Highlights</h3>
        </div>

        {loading && <div className="loading-state">Loading...</div>}
        {error && (
          <div className="error-state">
            Error: {typeof error === "string" ? error : "Something went wrong!"}
          </div>
        )}

        {!loading && !error && (
          <>
            <div className="expertlist-list">
              {expertsList}
            </div>

            {totalPages > 1 && (
              <Pagination
                totalPages={totalPages}
                currentPage={currentPage}
                onPageChange={handlePageChange}
              />
            )}
          </>
        )}
      </div>
    </section>
  );
};

export default memo(ExpertList);
