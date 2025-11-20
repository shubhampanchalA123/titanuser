import React, { useState, useEffect } from "react";
import { NavLink, Link } from "react-router-dom";
import { Logo } from "../../../assets/images";
import ProfileDropdown from "../../../helper/ProfileDropdown";
import MobileHeader from "../../../helper/MobileHeader";

const Header = () => {
  const [isFixed, setIsFixed] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Sticky header effect
  useEffect(() => {
    const handleScroll = () => {
      setIsFixed(window.scrollY > 71);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Check login status on mount
  useEffect(() => {
    const userId = localStorage.getItem("UserId");
    setIsLoggedIn(!!userId);
  }, []);

  const addClass = () => {
    document.body.classList.toggle("open-sidebar");
  };
  const removeClass = () => {
    document.body.classList.remove("open-sidebar");
  };
  return (
    <>
      <header className={isFixed ? "fixed" : ""}>
        <div className="container">
          <div className="hdr-main">
            {/* Logo */}
            <div className="logo">
              <Link to="/">
                <img src={Logo} alt="Logo" />
              </Link>
            </div>

            {/* Navigation */}
            <div className="hdr-navigation">
              <nav>
                <ul>
                  <li>
                    <NavLink
                      to="/"
                      end
                      className={({ isActive }) => (isActive ? "active" : "")}
                    >
                      Home
                    </NavLink>
                  </li>
                  <li>
                    <NavLink
                      to="/about-us"
                      className={({ isActive }) => (isActive ? "active" : "")}
                    >
                      About us
                    </NavLink>
                  </li>
                  <li>
                    <NavLink
                      to="/blog"
                      className={({ isActive }) => (isActive ? "active" : "")}
                    >
                      Blogs
                    </NavLink>
                  </li>
                  <li>
                    <NavLink
                      to="/forum"
                      className={({ isActive }) => (isActive ? "active" : "")}
                    >
                      Forum
                    </NavLink>
                  </li>
                  <li>
                    <NavLink
                      to="/contact"
                      className={({ isActive }) => (isActive ? "active" : "")}
                    >
                      Contact us
                    </NavLink>
                  </li>
                </ul>
              </nav>
              <div className="close-menu" onClick={removeClass}>
                <span></span>
              </div>
            </div>

            {/* Auth Buttons */}
            <div className="hdr-btn">
              {!isLoggedIn ? (
                <>
                  <div className="register-btn">
                    <Link to="/sign-up">Register</Link>
                  </div>
                  <div className="login-btn">
                    <Link to="/login" className="btn btn-primary">
                      Login
                    </Link>
                  </div>
                </>
              ) : (
                <div className="rght-hdr">
                  <div className="hdrmr-main">
                    <ProfileDropdown />
                  </div>
                </div>
              )}
            </div>
            <div className="menu-icon" onClick={addClass}>
              <span></span>
            </div>
          </div>
        </div>
      </header>
      <MobileHeader />
    </>
  );
};

export default Header;
