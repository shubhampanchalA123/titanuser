import React from "react";
import { Testimonial1 } from "../../../assets/images";
import { SvgDegreeLongArrowIcon, SvgStarIcon } from "../../../assets/svg-files/SvgFiles";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { useEffect } from "react";
import { fetchTestimonials } from "../../../Redux-store/Slices/TestimonialSlice";

const Testimonial = () => {

  const {
    testimonials = [],
    loading,
    error,
    totalTestimonials
  } = useSelector((state) => state.testimonialdata);

  const dispatch = useDispatch();
  const imageBaseUrl = import.meta.env.VITE_IMAGEURL;

  useEffect(() => {
    dispatch(fetchTestimonials({ page: 1, limit: 4 })); // Fetch first 4 testimonials for slider
  }, [dispatch]);

  const settings = {
  dots: true,
  infinite: true,
  speed: 500, // Slide transition speed (milliseconds)
  autoplay: false,
  autoplaySpeed: 3000, // Slide change hone ka interval (milliseconds)
  slidesToShow: 2, // Default: 2 slides shown
  slidesToScroll: 1,
  arrows: false,
  responsive: [
    {
      breakpoint: 767, // For screen width <= 767px
      settings: {
        slidesToShow: 1, // Show only 1 slide
      },
    },
    
  ],
};

  // Extract plain text from HTML description
  const getPlainText = (html) => {
    const doc = new DOMParser().parseFromString(html, 'text/html');
    return doc.body.textContent || "";
  };

  if (loading) {
    return <div className="text-center py-5">Loading testimonials...</div>;
  }

  if (error) {
    return <div className="text-center py-5 text-danger">Error: {error}</div>;
  }

  return (
    <section className="testimonial-section">
      <div className="container">
        <div className="top-heading mb-50">
          <h5>Your Idea, Our Mission</h5>
          <h3>What Our Innovators Say</h3>
        </div>

        {testimonials.length > 0 ? (
          <Slider {...settings} className="testimonial-slider">
            {testimonials.map((testimonial) => (
              <div key={testimonial.id} className="testimonial-crd" style={{ maxHeight: '212px' }}>
                <div className="testimonial-img">
                  <img className="testimonial-logo"
                    src={
                      testimonial.user?.profileImage
                        ? imageBaseUrl + testimonial.user.profileImage
                        : Testimonial1
                    }
                    alt={`${testimonial.user?.firstName} ${testimonial.user?.lastName}`}
                  />
                </div>
                <div className="testimonial-content">
                  <div className="testimonial-rating">
                    {[...Array(5)].map((_, i) => (
                      <span key={i}>
                        <SvgStarIcon />
                      </span>
                    ))}
                  </div>
                  <p>
                    "{getPlainText(testimonial.description).substring(0, 150)}..."
                  </p>
                  <div className="testimonial-title">
                    <h6>{testimonial.user?.firstName} {testimonial.user?.lastName}</h6>
                    <span>{testimonial.testimonialTitle}</span>
                  </div>
                </div>
              </div>
            ))}
          </Slider>
        ) : (
          <div className="text-center py-5">No testimonials found</div>
        )}


        <div className="featured-viewsbtn">
          <Link to="/user-testimonial">
            View All
            <span>
              <SvgDegreeLongArrowIcon />
            </span>
          </Link>
        </div>

      </div>
    </section>
  );
};

export default Testimonial;