import React from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

const imageURL = import.meta.env.VITE_IMAGEURL;

const AboutBannerSection = ({ data }) => {
  const navigate = useNavigate();

  const handleDiscoverMore = () => {
    navigate("/forum", { state: { scrollTo: "domains" } }); // 👈 State pass karo
  };



  return (
    <section
      className="banner-section aboutus-section"
      style={{
        backgroundImage: `url(${data?.bannerImage ? imageURL + data.bannerImage : ""})`,
      }}
    >
      <div className="container">
        <div className="banner-main">
          <div className="banner-heading">
            <h5>{data?.bannerTitle || "Welcome to Titan Ideas"}</h5>

            <h1>
              {data?.bannerHeading || (
                <>
                  Empowering <span>Every</span> Idea,{" "}
                  <span>Elevating</span> Every Vision.
                </>
              )}
            </h1>

            <p>
              {data?.description ||
                "At Titan, we empower visionaries by transforming bold ideas into reality through expert validation, seamless execution, and cutting-edge technology."}
            </p>

            <div className="banner-btn">
              <button className="btn btn-primary" onClick={handleDiscoverMore}>
                Discover More
              </button>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutBannerSection;
