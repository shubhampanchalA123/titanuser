import React, { useEffect, useState } from "react";
import Api from "../../Apis/Api";
import DOMPurify from "dompurify";
import noTermsImg from "../../assets/images/nofaq.png"; 

const TermsOfService = () => {
  const [termsData, setTermsData] = useState(null);
  const [loading, setLoading] = useState(true);

  // Sanitization config
  const sanitizeConfig = {
    ALLOWED_TAGS: [
      "h1", "h2", "h3", "h4", "h5", "h6",
      "p", "br", "a", "ul", "ol", "li",
      "strong", "em", "u", "img", "div",
      "span", "blockquote", "hr"
    ],
    ALLOWED_ATTR: ["href", "src", "alt", "title", "class", "style"]
  };

  useEffect(() => {
    const fetchTerms = async () => {
      try {
        const res = await Api.getWithtoken("terms-privacy/get-policy?type=TERMS");
        if (res?.status && res?.data) {
          setTermsData(res.data);
        }
      } catch (err) {
        console.error("Error fetching Terms of Service:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchTerms();
  }, []);

  if (loading) return <p>Loading Terms & Conditions...</p>;

  // 👇 Agar data nahi mila toh fallback
  if (!termsData) {
    return (
      <div className="no-data">
        <div className="no-data-content">
          <img
            src={noTermsImg}
            alt="No Terms Found"
            className="no-data-img"
          />
          <h3>No Terms & Conditions Available</h3>
          <p>We’re working on publishing our Terms & Conditions. Please check back soon!</p>
        </div>
      </div>
    );
  }

  const cleanHTML = DOMPurify.sanitize(termsData?.content || "", sanitizeConfig);

  return (
    <div className="policy-main">
      <div className="privacy-container">
        {/* 👇 Always static heading */}
        <h1 style={{color:"#d7b434"}}>Terms & Conditions</h1>
       <hr />
        {/* 👇 Agar API se title mila ho to usko alag dikhaye */}
        {termsData?.title && (
          <h2 className="api-title">{termsData.title}</h2>
        )}

        <div
          className="privacy-content rich-text-content"
          dangerouslySetInnerHTML={{ __html: cleanHTML }}
        />
      </div>
    </div>
  );
};

export default TermsOfService;
