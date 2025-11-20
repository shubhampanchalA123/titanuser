import React, { useEffect, useCallback, useState } from "react";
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
import { fetchActiveUsers, resetUsers } from "../../../../Redux-store/Slices/MemberListSlice";
import { followUser, getFollowCounts } from "../../../../Redux-store/Slices/FollowerListSlice";
import AllMemberList from "../../../../helper/AllMemberList";
import { useNavigate } from "react-router-dom";

// Mapping object for userTage to SVG icons
const badgeMapping = {
  CONTRIBUTORS: <SvgDashContributorsIcon />,
  EXPERT: <SvgDashExpertIcon />,
  INNOVATOR: <SvgDashInnovatorIcon />,
  PREMIUM: <SvgDashPremiumIcon />,
};

const ActiveMembersTab = () => {
  const dispatch = useDispatch();
    const navigate = useNavigate();
  const { users, loading, error } = useSelector((state) => state.memberList);
  const [showAllMemberListPopup, setShowAllMemberListPopup] = useState(false);
  const limit = 5; // Limit for this page
  const activeOnly = true; // Always fetch active-only users
  const userId = localStorage.getItem("UserId");
  const imgBaseURL = import.meta.env.VITE_IMAGEURL;

  useEffect(() => {
    // Reset users before fetching new data
    dispatch(resetUsers());
    // Fetch active users with activeOnly=true
    dispatch(fetchActiveUsers({ limit, activeOnly }));
  }, [dispatch, limit]);

  const handleFollow = useCallback(
    (personId) => {
      dispatch(followUser(personId)).then(() => {
        // Refresh user list and follow counts after follow/unfollow
        dispatch(fetchActiveUsers({ limit, activeOnly }));
        dispatch(getFollowCounts(userId));
      });
    },
    [dispatch, limit, userId]
  );

  const handleFollowerListPopupToggle = () => {
    setShowAllMemberListPopup((prev) => !prev);
  };

  if (loading) return <p>Loading active members...</p>;
  if (error) return <p>Error: {error}</p>;

  
  return (
    <div className="follower-list">
      {Array.isArray(users) && users.length > 0 ? (
        users.map((user) => (
          <div key={user.id} className="follower-card">
            <img
              src={user?.profileImage ? `${imgBaseURL}${user.profileImage}` : ExpertImage1}
              alt={`${user.firstName} ${user.lastName}`}
              className="avatar"
            />
            <div className="follower-info">
              <div className="follower-name">
                {user.firstName} {user.lastName}
                {user.userTage !== "NOTAG" && badgeMapping[user.userTage] && (
                  <span className="badge">{badgeMapping[user.userTage]}</span>
                )}
              </div>
              <div className="follower-role">
                {user.occupation || "Unknown Profession"}
                <span
                  className="follow-link"
                  onClick={() => handleFollow(user.id)}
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
        <p>No active members found.</p>
      )}

      <div style={{ marginTop: "20px", textAlign: "center" }}>
        <button
          onClick={() => setShowAllMemberListPopup(true)}
          className="btn btn-primary"
        >
          View More
        </button>
      </div>

      {showAllMemberListPopup && (
        <AllMemberList activeOnly="true" handlePopup={handleFollowerListPopupToggle} />
      )}
    </div>
  );
};

export default ActiveMembersTab;