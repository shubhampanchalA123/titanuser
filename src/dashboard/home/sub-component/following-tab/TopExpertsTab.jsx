import React, { useEffect, useCallback, useState } from "react";
import AllMemberList from "../../../../helper/AllMemberList";
import {
  ExpertImage1,
  ExpertImage2,
  ExpertImage3,
  ExpertImage4,
} from "../../../../assets/images";
import {
  SvgDashContributorsIcon,
  SvgDashExpertIcon,
  SvgDashInnovatorIcon,
  SvgDashPremiumIcon,
} from "../../../../assets/svg-files/SvgFiles";
import { useDispatch, useSelector } from "react-redux";
import { fetchActiveUsers } from "../../../../Redux-store/Slices/MemberListSlice";
import { followUser, getFollowCounts } from "../../../../Redux-store/Slices/FollowerListSlice";
import { useNavigate } from "react-router-dom";

// Mapping object for userTage to SVG icons
const badgeMapping = {
  CONTRIBUTORS: <SvgDashContributorsIcon />,
  EXPERT: <SvgDashExpertIcon />,
  INNOVATOR: <SvgDashInnovatorIcon />,
  PREMIUM: <SvgDashPremiumIcon />,
};

const TopExpertsTab = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { users, loading, error } = useSelector((state) => state.memberList);
  const [showAllMemberListPopup, setShowAllMemberListPopup] = useState(false);
  const role = "EXPERT";
  const limit = 5;
  const userId = localStorage.getItem("UserId");
  const imgBaseURL = import.meta.env.VITE_IMAGEURL;

  useEffect(() => {
    dispatch(fetchActiveUsers({ role, limit }));
  }, [dispatch, role, limit]);

  const handleFollow = useCallback(
    (personId, e) => {
      e.stopPropagation(); // Prevent navigation when clicking follow
      dispatch(followUser(personId)).then(() => {
        dispatch(fetchActiveUsers({ role, limit }));
        dispatch(getFollowCounts(userId));
      });
    },
    [dispatch, role, limit, userId]
  );

  const handleFollowerListPopupToggle = () => {
    setShowAllMemberListPopup((prev) => !prev);
  };

  if (loading) return <p>Loading experts...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div className="follower-list">
      {Array.isArray(users) && users.length > 0 ? (
        users.map((user) => (
          <div 
            key={user.id} 
            className="follower-card"
            onClick={() => navigate(`/home/profile/${user.id}`)}
            style={{ cursor: "pointer" }}
          >
            <img
              src={user?.profileImage ? `${imgBaseURL}${user.profileImage}` : ExpertImage1}
              alt={`${user.firstName} ${user.lastName}`}
              className="avatar"
            />
            <div className="follower-info">
              <div 
                className="follower-name"
                onClick={(e) => {
                  e.stopPropagation();
                  navigate(`/profile/${user.id}`);
                }}
              >
                {user.firstName} {user.lastName}
                {user.userTage !== "NOTAG" && badgeMapping[user.userTage] && (
                  <span className="badge">{badgeMapping[user.userTage]}</span>
                )}
              </div>
              <div className="follower-role">
                {user.occupation || "Unknown Profession"}
                <span
                  className="follow-link"
                  onClick={(e) => handleFollow(user.id, e)}
                  style={{ cursor: "pointer" }}
                >
                  {user?.followedByCurrentUser ? (
                    <span className="following">Following</span>
                  ) : (
                    <span className="follow">Follow</span>
                  )}
                </span>
              </div>
            </div>
          </div>
        ))
      ) : (
        <p>No experts found.</p>
      )}

      <div style={{ marginTop: "20px", textAlign: "center" }}>
        <button
          onClick={() => setShowAllMemberListPopup(true)}
          className="btn btn-primary"
        >
          View More Experts
        </button>
      </div>

      {showAllMemberListPopup && (
        <AllMemberList role="EXPERT" handlePopup={handleFollowerListPopupToggle} />
      )}
    </div>
  );
};

export default TopExpertsTab;