import React from "react";
import { BlogBannerImage, ExpertImage1 } from "../../../assets/images";

const TeatimonialExpertBanner = ({detail}) => {
  return (
    <div
      className="detail-testmnalexpert"
      style={{ backgroundImage: `url(${BlogBannerImage})` }}
    >
      <div className="container">
        <div className="testmnalexpert-profile">
          <span style={{ backgroundImage: `url(${ExpertImage1})` }}></span>
          <div className="testmnalexpert-title">
            <h3>{detail?.user?.firstName}</h3>
            <p>{detail?.user?.lastName}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeatimonialExpertBanner;
