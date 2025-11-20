import React from 'react';
import DOMPurify from 'dompurify';

const DetailDescription = ({ detail }) => {
  // Enhanced sanitization config
  const sanitizeConfig = {
    ALLOWED_TAGS: [
      'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
      'p', 'br', 'a', 'ul', 'ol', 'li',
      'strong', 'em', 'u', 'img', 'div',
      'span', 'blockquote', 'hr'
    ],
    ALLOWED_ATTR: ['href', 'src', 'alt', 'title', 'class', 'style']
  };

  const cleanHTML = DOMPurify.sanitize(detail?.description || '', sanitizeConfig);

  return (
    <section className="detaildescription-section">
      <div className="container">
        <div className="detail-description">
          <h3>{detail?.blogTitle}</h3>
          <div 
            className="rich-text-content"
            dangerouslySetInnerHTML={{ __html: cleanHTML }} 
          />
        </div>
      </div>
    </section>
  );
};

export default DetailDescription;