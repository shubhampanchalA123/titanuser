import React, { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ExpertImage1 } from "../assets/images";
import { useSelector, useDispatch } from "react-redux";
import { fetchProfile } from "../Redux-store/Slices/UserProfile";
import {
  SvgDashboardHrdProfileIcon,
  SvgDashboardLogoutIcon,
} from "../assets/svg-files/SvgFiles";
import LogoutPopup from "./LogoutPopup";
const imgbaseURL = import.meta.env.VITE_IMAGEURL;

// import LogoutPopup from "./LogoutPopup";
// import { FeeImage } from "../assets/images";
const ProfileDropdown = () => {
    const userId = localStorage.getItem("UserId");
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [showProfile, setShowProfile] = useState(false);
  const [showLogoutPopup, setLogoutPopup] = useState(false);
  const selectRef = useRef();
  const { profile, loading, error } = useSelector((state) => state.profile);

  // const goToNext = (path) => {
  //   navigate(path);
  //   setShowProfile(false);
  // };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (selectRef.current && !selectRef.current.contains(event.target)) {
        setShowProfile(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [selectRef]);

  // // Fetch profile data on component mount
  useEffect(() => {
    dispatch(fetchProfile(userId));
  }, [dispatch]);

  const handleLogoutPopup = () => {
    setLogoutPopup((p) => !p);
  };

  return (
    <>
      <div className="profile-dropdown" ref={selectRef}>
        <div
          className="profile-dropdown-title"
          onClick={() => setShowProfile((p) => !p)}
        >
          <div className="profile-dropdown-bg">
            <span
              style={{
                backgroundImage: `url("${
                  profile?.profileImage
                    ? imgbaseURL + profile.profileImage
                    : ExpertImage1
                }")`,
              }}
            ></span>
          </div>
          <div className="profile-username">
            <h5>
              {profile?.firstName || ""}
              {profile?.lastName ? ` ${profile.lastName}` : ""}
            </h5>
            <p>{profile?.email}</p>
          </div>
        </div>
        {showProfile && (
          <div className="profile-dropdown-box">
            <ul>
              <li>
                <Link to="/home">
                  <SvgDashboardHrdProfileIcon />
                  Dashboard
                </Link>
              </li>
              <li>
                <Link to="/home/profile">
                  <SvgDashboardHrdProfileIcon />
                    View Profile
                </Link>
              </li>
              <li>
                <Link to="#" onClick={handleLogoutPopup}>
                  <SvgDashboardLogoutIcon />
                  Log Out
                </Link>
              </li>
            </ul>
          </div>
        )}
      </div>

      {showLogoutPopup && <LogoutPopup handlePopup={handleLogoutPopup} />}
    </>
  );
};

export default ProfileDropdown;
