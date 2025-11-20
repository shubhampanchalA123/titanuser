import React from "react";
import { Link } from "react-router-dom";
import DOMPurify from 'dompurify';

const Expertdetail = ({ detail }) => {
  // Sanitize HTML content
  const createSanitizedHTML = (html) => ({
    __html: DOMPurify.sanitize(html || "")
  });

  return (
    <div className="teatimonialExpertDetail">
      <div className="container">
        <div className="detailprofile">
          <div className="detail-description">
            <h3>{detail?.testimonialTitle || "Expert Details"}</h3>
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

export default Expertdetail;