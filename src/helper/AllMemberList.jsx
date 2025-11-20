import React, { useEffect, useCallback, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchAllMembers, resetMembers } from "../Redux-store/Slices/AllMemberListSlice";
import { followUser } from "../Redux-store/Slices/FollowerListSlice";
import { debounce } from "lodash";
import { ExpertImage1 } from "../assets/images";
import { getFollowCounts } from "../Redux-store/Slices/FollowerListSlice";
import {
  SvgDashContributorsIcon,
  SvgDashExpertIcon,
  SvgDashInnovatorIcon,
  SvgDashPremiumIcon,
} from "../assets/svg-files/SvgFiles";
import { useNavigate } from "react-router-dom";

const imgBaseURL = import.meta.env.VITE_IMAGEURL;

const badgeMapping = {
  CONTRIBUTORS: <SvgDashContributorsIcon />,
  EXPERT: <SvgDashExpertIcon />,
  INNOVATOR: <SvgDashInnovatorIcon />,
  PREMIUM: <SvgDashPremiumIcon />,
};

const AllMemberList = ({ handlePopup, role, activeOnly }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { users, loading, error } = useSelector((state) => state.allMemberList);
  const [searchText, setSearchText] = useState("");
  const userId = localStorage.getItem("UserId");

  const debouncedFetchMembers = useCallback(
    debounce((searchQuery) => {
      dispatch(fetchAllMembers({ role, searchText: searchQuery, activeOnly }));
    }, 500),
    [dispatch, role, activeOnly]
  );

  useEffect(() => {
    debouncedFetchMembers(searchText);
    return () => debouncedFetchMembers.cancel();
  }, [searchText, debouncedFetchMembers]);

  const handleFollow = useCallback(
    (personId, e) => {
      e.stopPropagation(); // Prevent navigation when clicking follow
      dispatch(followUser(personId)).then(() => {
        dispatch(fetchAllMembers({ role, searchText }));
        dispatch(getFollowCounts(userId));
      });
    },
    [dispatch, role, searchText, userId]
  );

  const handleSearchChange = (e) => {
    setSearchText(e.target.value);
  };

  return (
    <div className="main-popup follower-popup">
      <div className="lm-outer">
        <div className="lm-inner">
          <div className="popup-inner">
            <div className="card">
              <div className="card-body">
                <div className="popup-header-control">
                  <div className="top-heading">
                    <h3>All Members</h3>
                    <span onClick={handlePopup} aria-label="Close">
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
                  <input
                    placeholder="Search Members"
                    type="text"
                    value={searchText}
                    onChange={handleSearchChange}
                    className="search-input"
                    aria-label="Search members"
                  />
                </div>

                <div className="follower-list">
                  {loading && <p>Loading users...</p>}
                  {error && (
                    <p>Error: {typeof error === "string" ? error : error.message || "Failed to load users"}</p>
                  )}
                  {!loading &&
                    !error &&
                    (!Array.isArray(users) || users.length === 0) && <p>No users found.</p>}
                  {!loading &&
                    !error &&
                    Array.isArray(users) &&
                    users.length > 0 &&
                    users.map((follower) => (
                      <div 
                        key={follower.id} 
                        className="follower-card"
                        onClick={() => navigate(`/home/profile/${follower.id}`)}
                        style={{ cursor: "pointer" }}
                      >
                        <img
                          src={follower?.profileImage ? `${imgBaseURL}${follower.profileImage}` : ExpertImage1}
                          alt={`${follower?.firstName || ""} ${follower?.lastName || ""}`}
                          className="avatar"
                        />
                        <div className="follower-info">
                          <div 
                            className="follower-name"
                            onClick={(e) => {
                              e.stopPropagation();
                              navigate(`/profile/${follower.id}`);
                            }}
                          >
                            {follower?.firstName} {follower?.lastName}
                            {follower?.userTage !== "NOTAG" && badgeMapping[follower?.userTage] && (
                              <span className="badge">{badgeMapping[follower.userTage]}</span>
                            )}
                          </div>
                          <div className="follower-role">
                            {follower?.occupation || "Unknown Profession"}
                            <span
                              className="follow-link"
                              onClick={(e) => handleFollow(follower.id, e)}
                              style={{ cursor: "pointer" }}
                            >
                              {follower?.followedByCurrentUser ? (
                                <span className="following">Following</span>
                              ) : (
                                <span className="follow">Follow</span>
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
        <div className="popup-overlay" onClick={handlePopup}></div>
      </div>
    </div>
  );
};

export default AllMemberList;