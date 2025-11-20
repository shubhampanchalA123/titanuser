import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchPostRating,
  submitPostRating,
  resetRatingInfo 
} from "../Redux-store/Slices/PostRatingSlice";

const RareRatingPopup = ({ handlePopup, postId }) => {
  const dispatch = useDispatch();

  // Rating state (keys in lowercase for API)
  const [ratings, setRatings] = useState({
    reach: 0,
    affordblitiy: 0,
    relationality: 0,
    exclusivity: 0,
  });

  const { ratingInfo } = useSelector((state) => state.postRating);

  console.log("postRating",ratingInfo)
  // GET: Load existing rating
  useEffect(() => {
    if (postId) {
      dispatch(fetchPostRating(postId));
    }
  }, [dispatch, postId]);

  // Prefill stars if already rated
  useEffect(() => {
    if (ratingInfo?.userRating) {
      setRatings({
        reach: ratingInfo.userRating.reach,
        affordblitiy: ratingInfo.userRating.affordblitiy,
        relationality: ratingInfo.userRating.relationality,
        exclusivity: ratingInfo.userRating.exclusivity,
      });
      dispatch(resetRatingInfo());
    }
  }, [ratingInfo]);

  const handleRating = (category, value) => {
    setRatings((prev) => ({ ...prev, [category]: value }));
  };

  const handleSubmit = () => {
    dispatch(submitPostRating({ postId, ratingData: ratings }));
    handlePopup(); // Close popup
  };

  const categories = [
    { label: "Reach", key: "reach" },
    { label: "Affordability", key: "affordblitiy" },
    { label: "Rationality", key: "relationality" },
    { label: "Exclusivity", key: "exclusivity" },
  ];

  return (
    <div className="main-popup rarerating-popup">
      <div className="lm-outer">
        <div className="lm-inner">
          <div className="popup-inner">
            <div className="card">
              <div className="card-body">
                <div className="top-heading">
                  <h3>Rare Rating</h3>
                  <span onClick={handlePopup} className="close-icon">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      fill="currentColor"
                      className="bi bi-x-lg"
                      viewBox="0 0 16 16"
                    >
                      <path d="M2.146 2.854a.5.5 0 1 1 .708-.708L8 7.293l5.146-5.147a.5.5 0 0 1 .708.708L8.707 8l5.147 5.146a.5.5 0 0 1-.708.708L8 8.707l-5.146 5.147a.5.5 0 0 1-.708-.708L7.293 8z" />
                    </svg>
                  </span>
                </div>

                <div className="rarerating-popupmain">
                  {categories.map(({ label, key }) => (
                    <div className="rating-row" key={key}>
                      <label>{label}</label>
                      <div className="stars">
                        {[...Array(10)].map((_, index) => {
                          const starValue = index + 1;
                          return (
                            <span
                              key={index}
                              className={`star ${
                                ratings[key] >= starValue ? "filled" : ""
                              }`}
                              onClick={() => handleRating(key, starValue)}
                            >
                              <svg
                                width="24"
                                height="23"
                                viewBox="0 0 18 17"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                              >
                                <path
                                  d="M4.04685 16.5007L5.39134 10.7449L0.920898 6.87525L6.80957 6.36608L9.11581 0.9375L11.422 6.365L17.3096 6.87417L12.8392 10.7438L14.1848 16.4996L9.11581 13.4446L4.04685 16.5007Z"
                                  fill="currentColor"
                                />
                              </svg>
                            </span>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="rareratingpopup-btn">
                  <button className="btn btn-primary" onClick={handleSubmit}>
                    Submit
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Overlay */}
      <div className="popup-overlay" onClick={handlePopup}></div>
    </div>
  );
};

export default RareRatingPopup;
