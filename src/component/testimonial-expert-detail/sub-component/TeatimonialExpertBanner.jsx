import React from "react";
import { BlogBannerImage, ExpertImage1 } from "../../../assets/images";

const TeatimonialExpertBanner = ({detail}) => {
    const ImageBaseUrl = import.meta.env.VITE_IMAGEURL;
  return (
    <div
      className="detail-testmnalexpert"
    style={{
  backgroundImage: `url(${detail.user?.profileImage ? ImageBaseUrl + detail.user.profileImage : ExpertImage1})`,
}}
    >
      <div className="container">
        <div className="testmnalexpert-profile">
          <span style={{
  backgroundImage: `url(${detail.user?.profileImage ? ImageBaseUrl + detail.user.profileImage : ExpertImage1})`,
}}></span>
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
