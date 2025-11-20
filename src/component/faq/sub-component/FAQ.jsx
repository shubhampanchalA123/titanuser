import React, { useEffect, useState } from "react";
import Api from "../../../Apis/Api";
import DOMPurify from "dompurify";
import noFaqImg from "../../../assets/images/nofaq.png";

export default function FAQ() {
  const [faqData, setFaqData] = useState(null);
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
    const fetchFAQ = async () => {
      try {
        const res = await Api.getWithtoken("terms-privacy/get-policy?type=FAQ");
        if (res?.status && res?.data) {
          setFaqData(res.data);
        }
      } catch (err) {
        console.error("Error fetching FAQ:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchFAQ();
  }, []);

  if (loading) return <p>Loading FAQ...</p>;

  if (!faqData) {
    return (
      <div className="no-data">
        <div className="no-data-content">
          <img 
            src={noFaqImg}
            alt="No FAQ" 
            className="no-data-img"
          />
          <h3>No FAQs Available</h3>
          <p>We’re working on adding answers to your questions. Please check back soon!</p>
        </div>
      </div>
    );
  }

  // ✅ Fix: using content instead of description
  const cleanHTML = DOMPurify.sanitize(faqData?.content || "", sanitizeConfig);

  return (
    <div className="faq-main">

      <div className="container" style={{padding:"20px", border:"2px solid #d7b4343d", borderRadius:"10px", backgroundColor:"#000000ff"}}>
          <div className="top-heading" >
        <h5>{faqData?.title || "FREQUENTLY ASKED QUESTIONS"}</h5>
      </div>

      <div className="" >
        <div
          className="faq-content rich-text-content"
          dangerouslySetInnerHTML={{ __html: cleanHTML }}
        />
      </div>
      </div>
      
    </div>
  );
}
