import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { ExpertImage1 } from "../../../assets/images";
import { SvgStarSmallIcon } from "../../../assets/svg-files/SvgFiles";
import { fetchTestimonials } from "../../../Redux-store/Slices/TestiMonialSlice";

const UserTestimonial = () => {
  // const dispatch = useDispatch();
  const { testimonials, loading, error, status, message } = useSelector(
    (state) => state.testimonialdata
  );

  // useEffect(() => {
  //   dispatch(fetchTestimonials({ page: 1, limit: 3, searchText: "" }));
  // }, [dispatch]);

  const limitWords = (text, limit = 20) => {
    if (!text) return "";
    const words = text.trim().split(" ");
    return words.slice(0, limit).join(" ") + (words.length > limit ? "..." : "");
  };

  const limitCharacters = (text = "", limit = 25) => {
    return text.length > limit ? text.slice(0, limit) + "..." : text;
  };

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;
  if (!testimonials.length) return <p>No testimonials found.</p>;

  return (
    <section className="usertestimonial-section" style={{padding:"0px"}}>
      <div className="container">
        <div className="top-heading">
          {status && <p>{message}</p>}
        </div>
        <div className="usertestimonial-list">
          <ul>
            {testimonials.map((item, index) => (
              <li key={item.id || index}>
                <div className="usertestimonial-card">
                  <div className="usertestimonial-profilerating">
                    <div className="usertestimonial-profile">
                      <span
                        style={{
                          backgroundImage: `url(${item.user.profileImage || ExpertImage1})`,
                        }}
                      ></span>
                      <h4>{limitCharacters(`${item.user.firstName} ${item.user.lastName}`, 10) || "Unknown"}</h4>
                      <p>{limitCharacters(item.user.email, 20) || "N/A"}</p>
                    </div>
                    <div className="usertestimonial-rating">
                      <p>
                        Rating: N/A <SvgStarSmallIcon />
                      </p>
                    </div>
                  </div>
                  <div className="usertestimonial-description">
                    <h3>{limitWords(item.testimonialTitle, 5)}</h3>
                    <p>{limitWords(item.description, 25)}</p>
                    <Link to={`/detail/${item.id}`} className="read-more">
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
