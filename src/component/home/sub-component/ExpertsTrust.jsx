import React, { useState, useEffect } from "react";
import {
  SvgDegreeLongArrowIcon,
  SvgPasueIcon,
  SvgPlayIcon,
} from "../../../assets/svg-files/SvgFiles";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { Link } from "react-router-dom";

// Redux
import { useDispatch, useSelector } from "react-redux";
import { fetchExperts } from "../../../Redux-store/Slices/ExpertHighlightSlice"; 

const ExpertsTrust = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const dispatch = useDispatch();
  const { experts } = useSelector((state) => state.expertHighlight);
const IMAGE_BASE_URL = import.meta.env.VITE_IMAGEURL;

 useEffect(() => {
  dispatch(
    fetchExperts({
      page: 1,
      limit: 10,
      searchText: "",
    })
  );
}, [dispatch]);


  console.log("expoert",experts)

  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    centerMode: true,
    centerPadding: "160px",
    beforeChange: (oldIndex, newIndex) => {
      setCurrentSlide(newIndex);
    },
    responsive: [
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
          centerPadding: "40px",
        },
      },
    ],
  };

  return (
    <section className="experts-section">
      <div className="top-heading mb-50">
        <h5>Experts You Trust</h5>
        <h3>Meet the Experts Behind Innovation</h3>
      </div>

      <Slider {...settings} className="expert-slider">
        {experts?.map((exp, index) => {
          let className = "expert-card";
          if (index === currentSlide) {
            className += " center-image";
          } else if (index === currentSlide - 1 || index === currentSlide + 1) {
            className += " onther-image";
          }

          const fullName = `${exp.user.firstName} ${exp.user.lastName}`;

          return (
            <div key={exp.id} className={className}>
              <div className="expert-image">
                <img src={IMAGE_BASE_URL+exp.user.profileImage} alt={fullName} />
              </div>

              <div className="experts-content">
                <div className="expert-descp">
                  <h5>{fullName}</h5>
                  <p>{exp.expertTitle}</p>
                </div>

                <div className="expert-playicon">
                  <span>
                    <SvgPlayIcon />
                    <SvgPasueIcon />
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </Slider>

      <div className="featured-viewsbtn">
        <Link to="/expert">
          View All
          <span>
            <SvgDegreeLongArrowIcon />
          </span>
        </Link>
      </div>
    </section>
  );
};

export default ExpertsTrust;
