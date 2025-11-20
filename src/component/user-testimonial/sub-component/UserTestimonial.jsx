import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import DOMPurify from 'dompurify';
import Pagination from "../../../helper/Pagination";
import { ExpertImage1 } from "../../../assets/images";
import { SvgStarSmallIcon } from "../../../assets/svg-files/SvgFiles";
import { fetchTestimonials, setCurrentPage } from "../../../Redux-store/Slices/TestimonialSlice";

const UserTestimonial = () => {
  const dispatch = useDispatch();
  const {
    testimonials,
    loading,
    error,
    currentPage,
    totalPages,
    searchText,
    status,
    message,
  } = useSelector((state) => state.testimonialdata);

  console.log("totalpages", testimonials);
  useEffect(() => {
    dispatch(fetchTestimonials({ page: currentPage, limit: 10, searchText }));
  }, [dispatch, currentPage, searchText]);

  const handlePageChange = (page) => {
    dispatch(setCurrentPage(page));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const ImageBaseUrl = import.meta.env.VITE_IMAGEURL;
  // Strip HTML tags and limit words while preserving design
  const getCleanText = (html, wordLimit = 20) => {
    if (!html) return "";
    const cleanText = DOMPurify.sanitize(html, { ALLOWED_TAGS: [] });
    const words = cleanText.trim().split(/\s+/);
    return words.slice(0, wordLimit).join(" ") + (words.length > wordLimit ? "..." : "");
  };

  // Format user name safely with consistent display
  const formatUserName = (user) => {
    if (!user) return "Anonymous";
    const name = `${user.firstName || ""} ${user.lastName || ""}`.trim();
    return name || "Anonymous";
  };

  // Format email with word limit but preserve @domain
  const formatEmail = (email) => {

    if (!email) return "N/A";
    const [username, domain] = email.split('@');
    const limitedUsername = username.length > 10 
      ? `${username.substring(0, 10)}...` 
      : username;
    return domain ? `${limitedUsername}@${domain}` : limitedUsername;
  };

  if (loading) {
    return <div className="loading-spinner">Loading testimonials...</div>;
  }

  if (error) {
    return <div className="error-message">Error: {error.message || "Failed to load testimonials"}</div>;
  }

  if (!testimonials.length) {
    return <div className="no-testimonials">No testimonials found at the moment.</div>;
  }

  return (
    <section className="usertestimonial-section">
      <div className="container">
        <div className="top-heading">
          <h3>User Testimonials</h3>
          {status && <p className="status-message">{message}</p>}
        </div>

        <div className="usertestimonial-list">
          <ul>
            {testimonials.map((item) => (
              <li key={item.id}>
                <div className="usertestimonial-card">
                  <div className="usertestimonial-profilerating">
                    <div className="usertestimonial-profile">
                      <span
                        className="profile-image"
                      style={{
  backgroundImage: `url(${item.user?.profileImage ? ImageBaseUrl + item.user.profileImage : ExpertImage1})`,
}}
                        onError={(e) => {
                          e.target.style.backgroundImage = `url(${ExpertImage1})`;
                        }}
                        aria-label={`${formatUserName(item.user)}'s profile`}
                      />
                      <div className="user-info">
                        <h4 className="user-name" title={formatUserName(item.user)}>
                          {formatUserName(item.user).length > 15 
                            ? `${formatUserName(item.user).substring(0, 15)}...`
                            : formatUserName(item.user)}
                        </h4>
                        <p className="user-email" title={item.user?.email || "N/A"}>
                          {formatEmail(item.user?.email)}
                        </p>
                      </div>
                    </div>
                    <div className="usertestimonial-rating">
                      <p>
                        Rating: {item.rating || "N/A"} <SvgStarSmallIcon />
                      </p>
                    </div>
                  </div>
                  <div className="usertestimonial-description">
                    <h3 className="testimonial-title" title={item.testimonialTitle}>
                      {getCleanText(item.testimonialTitle, 8)}
                    </h3>
                    <p className="testimonial-content">
                      {getCleanText(item.description, 25)}
                    </p>
                    <Link 
                      to={`/detail/${item.id}`} 
                      className="read-more"
                      aria-label={`Read more about ${item.testimonialTitle}`}
                    >
                      Read more
                    </Link>
                  </div>
                </div>
              </li>
            ))}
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

export default UserTestimonial;