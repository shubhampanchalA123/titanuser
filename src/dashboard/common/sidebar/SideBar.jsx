import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { useEffect } from 'react';
import { toast } from "react-toastify";
import {
  SvgDashboardAboutIcon,
  SvgDashboardBlogIcon,
  SvgDashboardContentIcon,
  SvgDashboardForumIcon,
  SvgDashboardHomeIcon,
  SvgDashboardNotificationIcon,
  SvgDashboardPluseIcon,
  SvgDashboardProfileIcon,
} from '../../../assets/svg-files/SvgFiles';
import { Logo } from '../../../assets/images';
import PersonalInformationPopup from '../../../helper/PersonalInformationPopup';
import { fetchNotificationCount } from "../../../Redux-store/Slices/NotificationSlice";
import IdeaSharePopup from '../../../helper/IdeaSharePopup';
// Sidebar menu configuration
const sidebarMenu = [
  { name: 'Home', link: '/home', svg: <SvgDashboardHomeIcon /> },
  { name: 'About us', link: '/about-us', svg: <SvgDashboardAboutIcon /> },
  { name: 'Blogs', link: '/blog', svg: <SvgDashboardBlogIcon /> },
  { name: 'Forums', link: '/forum', svg: <SvgDashboardForumIcon /> },
  { name: 'Contact', link: '/contact', svg: <SvgDashboardContentIcon /> },
  { name: 'Profile', link: '/home/profile', svg: <SvgDashboardProfileIcon /> },
  {
    name: 'Notification',
    link: '/home/notification',
    svg: ({ count }) => (
      <div className="notification-badge">
        <SvgDashboardNotificationIcon />
        <span className="count">{count}</span>
      </div>
    ),
  },
];

const SideBar = () => {
  const location = useLocation();
  const dispatch = useDispatch();
  const activePath = location.pathname;
  const notificationCount = useSelector((state) => state.notificationList.count);
  const UsreToken = localStorage.getItem("UserToken")
  // State management
  const [showPersonalInformationPopup, setShowPersonalInformationPopup] = useState(false);
  const [showIdeaSharePopup, setShowIdeaSharePopup] = useState(false);
  const [expandSubMenus, setExpandSubMenus] = useState(null);

  const { profile } = useSelector((state) => state.profile);

  console.log(profile);
  // Toggle submenu expansion
  const handleToggle = (idx) => {
    setExpandSubMenus((prev) => (prev === idx ? null : idx));
  };

  // Toggle personal information popup
  const handlePersonalInformationPopupToggle = () => {

  // 🔥 Step 1: Token check
  if (!UsreToken) {
    toast.error("Please register first!");
    window.location.href = "/login";
    return;
  }


    const isDocOrCertAvailable =
      (profile?.documents?.length > 0 || profile?.certificates?.length > 0);

    if (isDocOrCertAvailable && profile?.isApproved !== "REJECTED") {
      setShowIdeaSharePopup((prev) => !prev);
    }
    else if (profile?.isApproved === "REJECTED") {
      const reason = profile?.rejectionReason || "Your profile was rejected. Please contact support.";
      toast.error(`Your profile was rejected. Reason: ${reason}`)
    }
    else {
      setShowPersonalInformationPopup((prev) => !prev);
    }
  };

  useEffect(() => {
    if (UsreToken) {
      dispatch(fetchNotificationCount());
    }
  }, [dispatch]);

  const handleAfterProfileSubmit = () => {
    setShowPersonalInformationPopup(false); // close personal info popup       
    setShowIdeaSharePopup(true); // open idea share popup
  };
  return (
    <aside className="sidenav">
      <div className="sidebar-top">
        {/* Logo Section */}
        <div className="logo-main">
          <span className="logo">
            <Link to="/">
              <img src={Logo} alt="Logo" />
            </Link>
          </span>
        </div>


        <div className="sidebarinner-main">
          {/* Action Buttons */}
          <div className="sidebarinner-btn">
            <button
              className="btn btn-primary"
              onClick={handlePersonalInformationPopupToggle}
            >
              <SvgDashboardPluseIcon /> Submit New Idea
            </button>
            <Link to="/home/subscription" className="premium-link">
              <span>
                <svg
                  fill="#000000"
                  viewBox="0 -5.47 56.254 56.254"
                  xmlns="http://www.w3.org/2000/svg"
                  width={20}
                  height={20}
                >
                  <path
                    d="M494.211,354.161l1.174-1.366H482.552L469.8,367.5h12.94Zm-8.4,13.336H510.05l-6.589-7.664-5.528-6.429-8.354,9.713Zm-15.856,2.329,24.1,25.356L482.53,369.826Zm40.824,0h-2.1l-8.829,0H485.083l12.774,28.1.082.178,12.17-26.8Zm-8.94,25.322,24.057-25.32H513.337Zm24.215-27.65L513.3,352.8H500.478l12.642,14.7Z"
                    transform="translate(-469.802 -352.795)"
                  />
                </svg>
              </span>
              Go To Premium
            </Link>
          </div>

          {/* Navigation Menu */}
          <div className="navbar-inner">
            <ul>
              {sidebarMenu.map((menu, idx) => (
                <li
                  key={idx}
                  className={`menu-item ${idx === expandSubMenus && menu.submenus ? 'menu-accordion' : ''
                    }`}
                >
                  <Link
                    onClick={() => handleToggle(idx)}
                    to={menu.submenus ? '#' : menu.link}
                    className={`menu-link ${expandSubMenus === idx || (!menu.submenus && activePath === menu.link)
                        ? 'active'
                        : ''
                      }`}
                  >
                    <span className="menu-icon">
                      {typeof menu.svg === 'function' ? menu.svg({ count: notificationCount }) : menu.svg}
                    </span>
                    <span className="menu-title">{menu.name}</span>
                    {menu.submenus && <span className="menu-arrow" />}
                  </Link>

                  {/* Submenu */}
                  {menu.submenus && (
                    <div
                      className={`menu-sub menu-sub-accordion menu-active-bg overflw-hdn ${expandSubMenus === idx ? 'max-h-400' : 'max-h-0'
                        }`}
                    >
                      {menu.submenus.map((subMenu, subIdx) => (
                        <div key={subIdx} className="menu-item">
                          <Link
                            className={`menu-link ${activePath === subMenu.link ? 'active' : ''}`}
                            to={subMenu.link}
                          >
                            <span className="menu-bullet">
                              <span className="bullet bullet-dot" />
                            </span>
                            <span className="menu-title">{subMenu.name}</span>
                          </Link>
                        </div>
                      ))}
                    </div>
                  )}
                </li>
              ))}
            </ul>
            <div className="advertisement">Advertisement</div>
          </div>
        </div>
      </div>

      {/* Personal Information Popup */}
      {showPersonalInformationPopup && (
        <PersonalInformationPopup
          handlePopup={handlePersonalInformationPopupToggle}
          handleAfterSubmit={handleAfterProfileSubmit} // ✅ New prop
        />
      )}

      {/* Idea Share Popup */}
      {showIdeaSharePopup && (
        <IdeaSharePopup handlePopup={handlePersonalInformationPopupToggle} />
      )}

    </aside>
  );
};

export default SideBar;