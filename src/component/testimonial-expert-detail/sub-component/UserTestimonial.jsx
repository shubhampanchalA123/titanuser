import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import DOMPurify from 'dompurify';
import { ExpertImage1 } from "../../../assets/images";
import { SvgStarSmallIcon } from "../../../assets/svg-files/SvgFiles";
import { fetchTestimonials } from "../../../Redux-store/Slices/TestiMonialSlice";

const UserTestimonial = () => {
  const dispatch = useDispatch();
    const ImageBaseUrl = import.meta.env.VITE_IMAGEURL;
  const { testimonials, loading, error, status, message } = useSelector(
    (state) => state.testimonialdata
  );

  useEffect(() => {
    dispatch(fetchTestimonials({ page: 1, limit: 3, searchText: "" }));
  }, [dispatch]);

  // Strip HTML tags and limit words
  const getCleanText = (html, wordLimit = 20) => {
    if (!html) return "";
    const cleanText = DOMPurify.sanitize(html, { ALLOWED_TAGS: [] });
    const words = cleanText.trim().split(/\s+/);
    return words.slice(0, wordLimit).join(" ") + (words.length > wordLimit ? "..." : "");
  };

  // Format email with domain preservation
  const formatEmail = (email) => {
    if (!email) return "N/A";
    const [username, domain] = email.split('@');
    if (!domain) return username.length > 20 ? `${username.slice(0, 20)}...` : username;
    return `${username.slice(0, 10)}...@${domain}`;
  };

  // Format name safely
  const formatName = (firstName, lastName) => {
    const name = `${firstName || ""} ${lastName || ""}`.trim();
    return name || "Unknown";
  };

  if (loading) return <div className="loading-spinner">Loading testimonials...</div>;
  if (error) return <div className="error-message">Error: {error.message || "Failed to load testimonials"}</div>;
  if (!testimonials.length) return <div className="no-testimonials">No testimonials found.</div>;

  return (
    <section className="usertestimonial-section" style={{ padding: "0px" }}>
      <div className="container">
        {status && <p className="status-message">{message}</p>}
        <div className="usertestimonial-list">
          <h1 className="related-headline">Related Testimonials ...</h1>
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
                        aria-label={`${formatName(item.user?.firstName, item.user?.lastName)}'s profile`}
                      />
                      <h4 className="user-name">
                        {formatName(item.user?.firstName, item.user?.lastName)}
                      </h4>
                      <p className="user-email">
                        {formatEmail(item.user?.email)}
                      </p>
                    </div>
                    <div className="usertestimonial-rating">
                      <p>
                        Rating: {item.rating || "N/A"} <SvgStarSmallIcon />
                      </p>
                    </div>
                  </div>
                  <div className="usertestimonial-description">
                    <h3 className="testimonial-title">
                      {getCleanText(item.testimonialTitle, 5)}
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
      </div>
    </section>
  );
};

export default UserTestimonial;