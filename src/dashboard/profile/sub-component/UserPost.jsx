import React, { useState } from "react";
import { useParams } from "react-router-dom";
import AllPostTabing from "./tabbing-profile/AllPostTabing";
import AlternateComments from "./tabbing-profile/AlternateComments";
import PremiumTabing from "./tabbing-profile/PremiumTabing";
import SponsorTabing from "./tabbing-profile/SponsorTabing";
import ExpertFeed from "./tabbing-profile/ExpertFeed";

const UserPost = () => {
  const [ProfileActiveTab, setProfileActiveTab] = useState(0);
  const { userId } = useParams(); // Get ID from URL params
  const userRole = localStorage.getItem("userRole");
  
  // Define all possible tabs
  const allTabs = [
    { title: "All Post", content: <AllPostTabing /> },
    {
      title: "Premium",
      content: <PremiumTabing />,
    },
    {
      title: "Sponsor",
      content: <SponsorTabing />,
    },
    {
      title: "Expert Feed",
      content: <ExpertFeed />,
      showOnlyFor: "EXPERT"
    },
    {
      title: "Alternate Comments",
      content: <AlternateComments />,
    },
  ];

  // Filter tabs - always show "All Post", show others based on role and params
  const Profiletabs = [
    allTabs[0], // Always include "All Post"
    ...(userId 
      ? [] // If there's an ID in params, don't show other tabs
      : allTabs.slice(1).filter(tab => 
          !tab.showOnlyFor || tab.showOnlyFor === userRole
        )
    )
  ];

  return (
    <div className="authposttabingtab">
      <div className="authposttabing-filter">
        <ul>
          {Profiletabs.map((Profiletab, index) => (
            <li key={index} onClick={() => setProfileActiveTab(index)}>
              <div
                className={`prfl-title ${
                  index === ProfileActiveTab ? "active" : ""
                }`}
              >
                <span className="tab-title">{Profiletab.title}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
      <div className="tab-content">
        {Profiletabs[ProfileActiveTab].content}
      </div>
    </div>
  );
};

export default UserPost;