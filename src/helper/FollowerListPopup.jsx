import React, { useEffect, useCallback } from "react";
import {
  ExpertImage1,
  ExpertImage2,
  ExpertImage3,
  ExpertImage4,
} from "../assets/images";
import {
  SvgDashContributorsIcon,
  SvgDashExpertIcon,
  SvgDashInnovatorIcon,
  SvgDashPremiumIcon,
} from "../assets/svg-files/SvgFiles";
import { useSelector, useDispatch } from "react-redux";
import { getFollowers,followUser} from "../Redux-store/Slices/FollowerListSlice";
import { getFollowCounts } from "../Redux-store/Slices/FollowerListSlice";

// Mapping object for userTage to SVG icons
const badgeMapping = {
  CONTRIBUTORS: <SvgDashContributorsIcon />,
  EXPERT: <SvgDashExpertIcon />,
  INNOVATOR: <SvgDashInnovatorIcon />,
  PREMIUM: <SvgDashPremiumIcon />,
};


const FollowingListPopup = ({ handlePopup }) => {
  const dispatch = useDispatch();
  const { followers, loading, error } = useSelector((state) => state.followerList || {});
  const userId = localStorage.getItem("UserId");
  const imgBaseURL = import.meta.env.VITE_IMAGEURL;

  useEffect(() => {
    if (userId) {
      dispatch(getFollowers(userId));
    } else {
      console.error("User ID not found in localStorage");
    }
  }, [dispatch, userId]);

  // Handler for follow button
  const handleFollow = useCallback(
    (followerId) => {
      dispatch(followUser(followerId)).then(() => {
        // Refresh following list after follow
        dispatch(getFollowers(userId));
        dispatch(getFollowCounts(userId)); // Refresh follow counts after following
      });
    },
    [dispatch, userId]
  );

  console.log("Followers:", followers);
  return (
    <>
      <div className="main-popup follower-popup">
        <div className="lm-outer">
          <div className="lm-inner">
            <div className="popup-inner">
              <div className="card">
                <div className="card-body">
                  <div className="top-heading">
                    <h3>Followers</h3>
                    <span onClick={handlePopup}>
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
                  <div className="follower-list">
                    {loading && <p>Loading followers...</p>}
                    {error && (
                      <p>Error: {typeof error === "string" ? error : error.message || "Failed to load following"}</p>
                    )}
                    {!loading &&
                      !error &&
                      (!Array.isArray(followers) || followers.length === 0) && <p>No followers found.</p>}
                    {!loading &&
                      !error &&
                      Array.isArray(followers) &&
                      followers.length > 0 &&
                      followers.map((follower) => (
                        <div key={follower?.id || Math.random()} className="follower-card">
                          <img
                            src={follower?.profileImage ? `${imgBaseURL}${follower.profileImage}` : ExpertImage1}
                            alt={`${follower?.firstName || ""} ${follower?.lastName || ""}`}
                            className="avatar"
                          />
                          <div className="follower-info">
                            <div className="follower-name">
                              {follower?.firstName} {follower?.lastName}
                              {follower?.userTage !== "NOTAG" && badgeMapping[follower?.userTage] && (
                                <span className="badge">{badgeMapping[follower.userTage]}</span>
                              )}
                            </div>
                            <div className="follower-role">
                              {follower?.occupation || "Unknown Profession"}{" "}
                              <span
                                className="follow-link"
                                onClick={() => handleFollow(follower.id)}
                                style={{ cursor: "pointer" }}
                              >
                                {follower?.followedByMe ? (
                                  <span className="following"></span>
                                ) : (
                                  <span className="follow">FollowBack</span>
                                )}
                              </span>
                            </div>
                          </div>
                        </div>
                      ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="popup-overlay" onClick={handlePopup}></div>
      </div>
    </>
  );
};

export default FollowingListPopup;