import React from "react";
import { BannerBg, Spacestation, Astronaut } from "../../../assets/images";
import { Link } from "react-router-dom";
const imageURL = import.meta.env.VITE_IMAGEURL;
const BannerSection = ({data,scrollToDiscover}) => {
  // Generate 20 stars
  // const stars = Array.from({ length: 20 }).map((_, i) => (
  //   <div
  //     key={`star-${i}`}
  //     className={`star ${i % 2 === 0 ? "star--move" : ""}`}
  //     style={{
  //       top: `${Math.random() * 80}%`,
  //       left: `${Math.random() * 100}%`,
  //       animationDelay: `${Math.random() * 2}s`,
  //       width: `${Math.random() * 5 + 5}px`,
  //       height: `${Math.random() * 5 + 5}px`,
  //       opacity: `${Math.random() * 0.5 + 0.5}`,
  //     }}
  //   >
  //     <svg viewBox="0 0 24 24" className="star-svg">
  //       <path
  //         fill="white"
  //         d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
  //       />
  //     </svg>
  //   </div>
  // ));

  // Moon, planets, space station, and astronaut
  // const celestialBodies = [
  //   {
  //     type: "moon",
  //     className: "moon",
  //     style: { top: "20%", left: "10%", width: "60px", height: "60px" },
  //   },
  //   {
  //     type: "planet",
  //     className: "planet planet--red",
  //     style: { top: "30%", left: "70%", width: "40px", height: "40px" },
  //   },
  //   {
  //     type: "planet",
  //     className: "planet planet--blue",
  //     style: { top: "50%", left: "20%", width: "50px", height: "50px" },
  //   },
  //   {
  //     type: "planet",
  //     className: "planet planet--yellow",
  //     style: { top: "60%", left: "80%", width: "30px", height: "30px" },
  //   },
  //   {
  //     type: "planet",
  //     className: "planet planet--green",
  //     style: { top: "10%", left: "50%", width: "35px", height: "35px" },
  //   },
  //   {
  //     type: "iss",
  //     className: "iss",
  //     style: { top: "40%", left: "30%", width: "70px", height: "70px" },
  //   },
  //   {
  //     type: "astronaut",
  //     className: "astronaut",
  //     style: { top: "30%", left: "80%", width: "100px", height: "100px" }, // Positioned on the right side
  //   },
  // ].map((body, i) => (
  //   <div key={`body-${i}`} className={body.className} style={body.style}>
  //     {body.type === "moon" ? (
  //       <svg viewBox="0 0 24 24" className="moon-svg">
  //         <circle cx="12" cy="12" r="10" fill="#d3d3d3" />
  //         <circle cx="8" cy="8" r="2" fill="#b0b0b0" />
  //         <circle cx="15" cy="15" r="1.5" fill="#b0b0b0" />
  //         <circle cx="10" cy="16" r="1" fill="#b0b0b0" />
  //       </svg>
  //     ) : body.type === "iss" ? (
  //       <img src={Spacestation} alt="International Space Station" className="iss-img" />
  //     ) : body.type === "astronaut" ? (
  //       <img src={Astronaut} alt="Astronaut" className="astronaut-img" />
  //     ) : (
  //       <svg viewBox="0 0 24 24" className="planet-svg">
  //         <circle cx="12" cy="12" r="10" fill="currentColor" />
  //         {body.className.includes("yellow") && (
  //           <path
  //             d="M12 2a10 10 0 010 20 10 10 0 010-20m0 2a8 8 0 100 16 8 8 0 000-16"
  //             fill="none"
  //             stroke="#d4af37"
  //             strokeWidth="1"
  //           />
  //         )}
  //       </svg>
  //     )}
  //   </div>
  // ));

  // Split "Welcome to Titan Ideas" into individual characters with spaces
const welcomeText = (data?.bannerTitle || "Welcome to Titan Ideas").split("").map((char, index) => (
  <span
    key={index}
    style={{
      animationDelay: `${index * 0.1}s`,
      marginRight: char === " " ? "8px" : "3px",
    }}
  >
    {char}
  </span>
));


  return (
    <section
      className="banner-section"
      style={{
        backgroundImage: `url(${data?.bannerImage ? imageURL + data.bannerImage : BannerBg})`,
      }}
    >
      <div className="stars-container">
        {/* {stars}
        {celestialBodies} */}
      </div>
      <div className="container">
        <div className="banner-heading">
          <div className="wave-container">
            <h5 className="">{welcomeText}</h5>
          </div>
          <h1>
            {/* Empowering <span>visionaries</span> by transforming raw ideas into successful{" "}
            <span>innovations</span>. */}

            {data?.bannerHeading || "Empowering visionaries by transforming raw ideas into successful innovations."}
          </h1>
          <p>
            {data?.description ||
              "Join our community of innovators and turn your ideas into reality. Explore diverse industry domains, connect with like-minded individuals, and bring your vision to life."}
          </p>
          <div className="banner-btn">
            <Link onClick={scrollToDiscover} className="btn btn-primary">
              Explore
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BannerSection;