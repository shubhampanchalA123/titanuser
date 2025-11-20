import React from "react";
import { SvgStarSmallIcon } from "../../../assets/svg-files/SvgFiles";
import { ExpertImage1, ExpertProfile } from "../../../assets/images";
import { Link } from "react-router-dom";
import DOMPurify from 'dompurify';

const TeatimonialExpertDetail = ({ detail }) => {
  // Sanitize HTML content
  const createSanitizedHTML = (html) => ({
    __html: DOMPurify.sanitize(html || "")
  });

  // Rating data - can be moved to props
  const ratings = [
    { label: "Reach", value: "9/10" },
    { label: "Affordability", value: "5/10" },
    { label: "Rationality", value: "2/10" },
    { label: "Exclusivity", value: "6/10" },
    { label: "Total", value: "36/40", isTotal: true }
  ];

  return (
    <div className="teatimonialExpertDetail">
      <div className="container">
        <div className="detailprofile">
          {/* Ratings Section */}
          <div className="post-stats">
            {ratings.map((rating, index) => (
              <div key={index} className={`post-stat ${rating.isTotal ? 'post-total' : ''}`}>
                <strong>{rating.label}:</strong> {rating.value}{" "}
                <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
                  <path
                    d="M2.50561 10.7304L3.35273 7.10071L0.536041 4.66044L4.24631 4.33936L5.6994 0.916016L7.15249 4.33867L10.8621 4.65976L8.04539 7.10003L8.8932 10.7297L5.6994 8.80316L2.50561 10.7304Z"
                    fill="#050505"
                  />
                </svg>
              </div>
            ))}
          </div>

          {/* Description Section */}
          <div className="detail-description">
            <h3>{detail?.testimonialTitle || "Testimonial Details"}</h3>
            {detail?.description ? (
              <div 
                dangerouslySetInnerHTML={createSanitizedHTML(detail.description)}
                className="rich-text-content"
              />
            ) : (
              <p>No description available</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeatimonialExpertDetail;