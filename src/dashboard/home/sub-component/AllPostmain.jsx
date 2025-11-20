import React, { useState } from "react";
import AllPost from "./tab/AllPost";
import MyFeed from "./tab/MyFeed";
import RareIdeas from "./tab/RareIdeas";
import Trending from "./tab/Trending";
import ActiveMembersTab from "./following-tab/ActiveMembersTab";
import AllFollowerTab from "./following-tab/AllFollowerTab";
import TopExpertsTab from "./following-tab/TopExpertsTab";
import ExpertFeed from "./tab/ExpertFeed";
import { useDispatch } from "react-redux";
import { useLocation } from "react-router-dom";
import { setSearchContext } from "../../../Redux-store/Slices/SearchSlice";
// import "./AllPostmain.css"; // 👈 Include the CSS file 

const AllPostmain = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [FollowerActiveTab, setFollowerActiveTab] = useState(0);
  const [isFollowingVisible, setIsFollowingVisible] = useState(true);
  const userRole = localStorage.getItem("userRole");
  const dispatch = useDispatch();
  const location = useLocation();

const tabs = [
  { title: "All Post", content: <AllPost /> },
  ...(localStorage.getItem("UserId")
    ? [{ title: "My Feed", content: <MyFeed /> }]
    : []),
  { title: "Rare Ideas", content: <RareIdeas /> },
  { title: "Trending", content: <Trending /> },
  ...(userRole === "EXPERT"
    ? [
        // { title: "Expert Feed", content: <ExpertFeed /> }
    ]
    : []),
];


  const Followertabs = [
    { title: "All", content: <AllFollowerTab /> },
    { title: "Active Members", content: <ActiveMembersTab /> },
    { title: "Top Experts", content: <TopExpertsTab /> },
  ];

 const handleTabChange = (index) => {
  setActiveTab(index);

  if (location.pathname === "/home") {
    // Create a mapping between tab titles and search contexts
    const titleToContext = {
      "All Post": "all-posts",
      "My Feed": "my-feed",
      "Rare Ideas": "rare-ideas",
      "Trending": "trending",
      "Expert Feed": "expert-feed",
    };

    // Get the context based on the selected tab's title
    const selectedTab = tabs[index];
    const context = titleToContext[selectedTab.title] || "";
    
    dispatch(setSearchContext(context));
  }
};
  return (
    <div className="postmain-post">
      <div className="post-tablist">
        <ul>
          {tabs.map((tab, index) => (
            <li key={index} onClick={() => handleTabChange(index)}>
              <div className={`prfl-title ${index === activeTab ? "active" : ""}`}>
                <span className="tab-title">{tab.title}</span>
              </div>
            </li>
          ))}
        </ul>

        <div
          className="following-fiel"
          onClick={() => setIsFollowingVisible(!isFollowingVisible)}
        >
          <span>
            {isFollowingVisible ? (
              <svg width="15" height="8" viewBox="0 0 15 8" fill="none">
                <path
                  d="M0.239632 0.66945L0.731092 0.223187C1.05133 -0.0672021 1.57182 -0.0672021 1.89157 0.223187L7.49689 5.31178L13.1084 0.217544C13.2629 0.0773891 13.4689 0 13.6885 0C13.9084 0 14.1144 0.0773891 14.269 0.217544L14.7604 0.663807C14.9149 0.804067 15 0.991057 15 1.19056C15 1.39005 14.9149 1.57715 14.7604 1.71731L8.0792 7.78279C7.9242 7.92328 7.71725 8.00044 7.49726 8C7.2764 8.00044 7.06958 7.92328 6.9147 7.78279L0.239632 1.72295C0.0851213 1.5828 0 1.3957 0 1.1962C0 0.996707 0.0851213 0.80961 0.239632 0.66945Z"
                  fill="white"
                />
              </svg>
            ) : (
              <svg width="15" height="8" viewBox="0 0 15 8" fill="none">
                <path
                  d="M6.9147 0.217211L0.239632 6.27705C0.0851213 6.4172 0 6.6043 0 6.8038C0 7.00329 0.0851213 7.19039 0.239632 7.33055L0.731092 7.77681C1.05133 8.0672 1.57182 8.0672 1.89157 7.77681L7.49689 2.68822L13.1084 7.78246C13.2629 7.92261 13.4689 8 13.6885 8C13.9084 8 14.1144 7.92261 14.269 7.78246L14.7604 7.33619C14.9149 7.19593 15 7.00894 15 6.80944C15 6.60995 14.9149 6.42285 14.7604 6.28269L8.0792 0.217211C7.9242 0.0767221 7.71725 -0.000440598 7.49726 1.90735e-06C7.2764 -0.000440598 7.06958 0.0767221 6.9147 0.217211Z"
                  fill="white"
                />
              </svg>
            )}
          </span>
          <p>All Following</p>
        </div>
      </div>

      <div className={`postgrid-main ${isFollowingVisible ? "grid-active" : ""}`}>
        <div className="user-table-detail">
          <div className="tab-content">{tabs[activeTab].content}</div>
        </div>

        {isFollowingVisible && (
          <div className="following-list">
            <div className="follower-tab">
              <ul>
                {Followertabs.map((followertab, index) => (
                  <li key={index} onClick={() => setFollowerActiveTab(index)}>
                    <div
                      className={`prfl-title ${
                        index === FollowerActiveTab ? "followeractive" : ""
                      }`}
                    >
                      <span className="tab-title">{followertab.title}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <div className="user-table-detail">
              <div className="tab-content">
                {Followertabs[FollowerActiveTab].content}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AllPostmain;
