import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { ProfileMain, UserPost } from "./sub-component";
import AllFollowerTab from "../home/sub-component/following-tab/AllFollowerTab";
import ActiveMembersTab from "../home/sub-component/following-tab/ActiveMembersTab";
import TopExpertsTab from "../home/sub-component/following-tab/TopExpertsTab";
import { fetchProfile, fetchUserProfile } from "../../Redux-store/Slices/UserProfile";
import { useSelector, useDispatch } from "react-redux";

const ProfilePage = () => {
  // State for tab management
  const [activeTab, setActiveTab] = useState(0);
  const [showFollowing, setShowFollowing] = useState(true);
  
  const { 
    profile,          // Your own profile
    userProfile,      // Other user's profile
    loading,         // Loading state for your profile
    userProfileLoading, // Loading state for other user's profile
    error,           // Error for your profile
    userProfileError  // Error for other user's profile
  } = useSelector((state) => state.profile);
  
  const dispatch = useDispatch();
  const localUserId = localStorage.getItem("UserId");
  const { userId: urlUserId } = useParams();

  // Determine which profile data to use based on URL
  const displayedProfile = urlUserId ? userProfile : profile;
  const displayedLoading = urlUserId ? userProfileLoading : loading;
  const displayedError = urlUserId ? userProfileError : error;

  useEffect(() => {
    const finalUserId = urlUserId || localUserId;

    if (finalUserId) {
      console.log("Fetching profile for user ID:", finalUserId);
      if (urlUserId) {
        // If URL has userId param, fetch other user's profile
        dispatch(fetchUserProfile(finalUserId));
      } else {
        // If no URL param, fetch your own profile
        dispatch(fetchProfile(finalUserId));
      }
    } else {
      console.error("No user ID found in URL or localStorage");
    }
  }, [dispatch, urlUserId, localUserId]);

  // Tab configuration
  const followerTabs = [
    { 
      title: "All", 
      content: <AllFollowerTab /> 
    },
    { 
      title: "Active Members", 
      content: <ActiveMembersTab /> 
    },
    { 
      title: "Top Experts", 
      content: <TopExpertsTab /> 
    },
  ];

  return (
    <div className="postgrid-main pofile-postfollower">
      <div className="postgrid-innermn">
        {/* Profile header section - pass the appropriate profile data */}
        <ProfileMain 
          profile={displayedProfile} 
          loading={displayedLoading} 
          error={displayedError} 
        />
        
        {/* User posts section */}
        <UserPost />
      </div>
      
      <div className="postgrid-innermn">
        {/* Following section toggle */}
        <div className="post-tablist">
          <div 
            className="following-fiel" 
            onClick={() => setShowFollowing(!showFollowing)}
          >
            <span>
              {showFollowing ? (
                // Down arrow icon
                <svg width="15" height="8" viewBox="0 0 15 8" fill="none">
                  <path d="M0.239632 0.66945L0.731092 0.223187C1.05133 -0.0672021 1.57182 -0.0672021 1.89157 0.223187L7.49689 5.31178L13.1084 0.217544C13.2629 0.0773891 13.4689 0 13.6885 0C13.9084 0 14.1144 0.0773891 14.269 0.217544L14.7604 0.663807C14.9149 0.804067 15 0.991057 15 1.19056C15 1.39005 14.9149 1.57715 14.7604 1.71731L8.0792 7.78279C7.9242 7.92328 7.71725 8.00044 7.49726 8C7.2764 8.00044 7.06958 7.92328 6.9147 7.78279L0.239632 1.72295C0.0851213 1.5828 0 1.3957 0 1.1962C0 0.996707 0.0851213 0.80961 0.239632 0.66945Z" fill="white"/>
                </svg>
              ) : (
                // Up arrow icon
                <svg width="15" height="8" viewBox="0 0 15 8" fill="none">
                  <path d="M6.9147 0.217211L0.239632 6.27705C0.0851213 6.4172 0 6.6043 0 6.8038C0 7.00329 0.0851213 7.19039 0.239632 7.33055L0.731092 7.77681C1.05133 8.0672 1.57182 8.0672 1.89157 7.77681L7.49689 2.68822L13.1084 7.78246C13.2629 7.92261 13.4689 8 13.6885 8C13.9084 8 14.1144 7.92261 14.269 7.78246L14.7604 7.33619C14.9149 7.19593 15 7.00894 15 6.80944C15 6.60995 14.9149 6.42285 14.7604 6.28269L8.0792 0.217211C7.9242 0.0767221 7.71725 -0.000440598 7.49726 1.90735e-06C7.2764 -0.000440598 7.06958 0.0767221 6.9147 0.217211Z" fill="white"/>
                </svg>
              )}
            </span>
            <p>All Following</p>
          </div>
        </div>

        {/* Following tabs content */}
        {showFollowing && (
          <div className="following-list">
            <div className="follower-tab">
              <ul>
                {followerTabs.map((tab, index) => (
                  <li key={index} onClick={() => setActiveTab(index)}>
                    <div className={`prfl-title ${index === activeTab ? "followeractive" : ""}`}>
                      <span className="tab-title">{tab.title}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <div className="user-table-detail">
              <div className="tab-content">
                {followerTabs[activeTab].content}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProfilePage;