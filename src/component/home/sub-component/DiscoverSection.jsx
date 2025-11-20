import React, { useEffect } from "react";
import { Link, useNavigation } from "react-router-dom";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { fetchDomains } from "../../../Redux-store/Slices/AllDomainsSlice";
import { setSelectedDomainId } from "../../../Redux-store/Slices/SearchSlice"; 
const DiscoverSection = ({ref}) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { domains, loading, error } = useSelector((state) => state.domains);
  const IMAGEURL = import.meta.env.VITE_IMAGEURL;

  useEffect(() => {
    dispatch(fetchDomains());
  }, [dispatch]);

  const handleDomainChange =(id)=>{
    dispatch(setSelectedDomainId(id))
    navigate("/home")
  }

  // Slider settings based on domain count
  const settings = {
    dots: true,
    infinite: domains.length > 5, // infinite only if enough items
    speed: 500,
    slidesToShow: domains.length < 5 ? domains.length : 5,
    slidesToScroll: 1,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };

  return (
    <section className="discover-section" ref={ref}>
      <div className="container">
        <div className="top-heading">
          <h5>Discover our forums</h5>
          <h3>Explore our Diverse Industry Domains</h3>
        </div>
      </div>

      <div className="discover-main">
        <div className="container">
          {loading ? (
            <p>Loading domains...</p>
          ) : error ? (
            <p>Error: {error}</p>
          ) : domains.length > 0 ? (
            <div className="discover-list">
              <Slider {...settings}>
                {domains.map((item, index) => (
                  <div key={index}>
                    <a className="discover-card" onClick={()=>handleDomainChange(item.id)}>
                      <div className="disc-image">
                        <img
                          src={IMAGEURL + item.domainIcon}
                          alt={item.domainTitle}
                          loading="lazy"
                        />
                      </div>
                      <h4>{item.domainTitle}</h4>
                      <p>{item.description}</p>
                    </a>
                  </div>
                ))}
              </Slider>
            </div>
          ) : (
            <p>No domains found.</p>
          )}

          <div className="discover-btn">
            <Link to="/forum" className="btn btn-primary">
              View All
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DiscoverSection;
