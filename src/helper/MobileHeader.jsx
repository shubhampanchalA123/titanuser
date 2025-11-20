import React from "react";
import { Link } from "react-router-dom";
import { ExpertImage1 } from "../assets/images";

const MobileHeader = () => {
  const removeClass = () => {
    document.body.classList.remove("open-sidebar");
  };

  return (
    <div className="sm-sidebar">
      <div className="sm-sidebar-inner">
        <div className="sm-mobile-auth">
          <div className="register-btn">
            <Link to="/sign-up">Register</Link>
          </div>
          <div className="login-btn">
            <Link to="/login" className="btn btn-primary">
              Login
            </Link>
          </div>
        </div>
        {/* Optional profile section */}
        <div className="sm-sidebar-header">
          <div className="profile-image">
            <span
              style={{
                backgroundImage: `url(${ExpertImage1})`,
              }}
            ></span>
          </div>
          <div className="profile-details">
            <h3>Mu'adh Ward Kouri</h3>
            <p>ward@mail.com</p>
            <Link to="/my-account" onClick={removeClass}>
              Edit
            </Link>
          </div>
        </div>
       

        {/* Navigation Section */}
        <div className="sm-sidebar-navigation">
          <nav>
            <ul>
              <li>
                <Link to="/" onClick={removeClass}>
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about-us" onClick={removeClass}>
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/blog" onClick={removeClass}>
                  Blogs
                </Link>
              </li>
              <li>
                <Link to="/forum" onClick={removeClass}>
                  Forum
                </Link>
              </li>
              <li>
                <Link to="/contact" onClick={removeClass}>
                  Contact Us
                </Link>
              </li>
            </ul>
          </nav>
        </div>

        {/* Close Button */}
        <div className="close-menu" onClick={removeClass}>
          <span></span>
        </div>
      </div>

      {/* Overlay */}
      <div className="overlay" onClick={removeClass}></div>
    </div>
  );
};

export default MobileHeader;
