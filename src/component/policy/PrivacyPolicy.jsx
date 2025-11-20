import React, { useEffect, useState } from "react";
import Api from "../../Apis/Api";
import DOMPurify from "dompurify";
import noPrivacyImg from "../../assets/images/nofaq.png"; 

const PrivacyPolicy = () => {
  const [policyData, setPolicyData] = useState(null);
  const [loading, setLoading] = useState(true);

  const sanitizeConfig = {
    ALLOWED_TAGS: [
      "h1","h2","h3","h4","h5","h6",
      "p","br","a","ul","ol","li",
      "strong","em","u","img","div",
      "span","blockquote","hr"
    ],
    ALLOWED_ATTR: ["href","src","alt","title","class","style"]
  };

  useEffect(() => {
    const fetchPolicy = async () => {
      try {
        const res = await Api.getWithtoken("terms-privacy/get-policy?type=PRIVACY");
        if (res?.status && res?.data) {
          setPolicyData(res.data);
        }
      } catch (err) {
        console.error("Error fetching Privacy Policy:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchPolicy();
  }, []);

  if (loading) return <p>Loading Privacy Policy...</p>;

  if (!policyData) {
    return (
      <div className="no-data">
        <div className="no-data-content">
          <img src={noPrivacyImg} alt="No Privacy Policy" className="no-data-img" />
          <h3>No Privacy Policy Available</h3>
          <p>We’re working on updating our Privacy Policy. Please check back soon!</p>
        </div>
      </div>
    );
  }

  const cleanHTML = DOMPurify.sanitize(policyData?.content || "", sanitizeConfig);

  return (
    <div className="policy-main">
      <div className="privacy-container">
        {/* 👇 Always static heading */}
        <h1 style={{color:"#d7b434"}}>Privacy Policy</h1>
        <hr />
        {/* 👇 Agar API se title mila ho to niche dikhao */}
        {policyData?.title && (
          <h2 className="api-title">{policyData.title}</h2>
        )}

        <div
          className="privacy-content rich-text-content"
          dangerouslySetInnerHTML={{ __html: cleanHTML }}
        />
      </div>
    </div>
  );
};

export default PrivacyPolicy;
