import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import Pagination from "../../../helper/Pagination";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchExperts,
  setCurrentPage,
} from "../../../Redux-store/Slices/ExpertHighlightSlice";
import { ExpertImage1 } from "../../../assets/images";
import DOMPurify from 'dompurify';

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
    dispatch(fetchExperts({ page: currentPage, limit: 6, searchText }));
  }, [dispatch, currentPage, searchText]);

  const handlePageChange = (page) => {
    dispatch(setCurrentPage(page));
    window.scrollTo(0, 0);
  };

  // Utility to strip HTML tags and truncate by word count
  const getPlainText = (html, maxWords) => {
    if (!html) return "";
    // Remove HTML tags first
    const cleanText = DOMPurify.sanitize(html, { ALLOWED_TAGS: [] });
    // Then truncate by word count
    const words = cleanText.trim().split(/\s+/);
    return words.length > maxWords
      ? words.slice(0, maxWords).join(" ") + "..."
      : cleanText;
  };

  return (
    <section className="expertlist-section">
      <div className="container">
        <div className="top-heading">
          <h3>Expert Highlights</h3>
        </div>

        {loading && <div>Loading...</div>}
        {error && (
          <div>Error: {typeof error === "string" ? error : "Something went wrong!"}</div>
        )}

        {!loading && !error && (
          <>
            <div className="expertlist-list">
              <ul>
                {experts.length > 0 ? (
                  experts.map((item) => (
                    <li key={item.id}>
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
                    </li>
                  ))
                ) : (
                  <li>No active experts found.</li>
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
          </>
        )}
      </div>
    </section>
  );
};

export default ExpertList;