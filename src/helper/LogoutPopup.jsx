import React from "react";
import { SvgLogoutIcon } from "../assets/svg-files/SvgFiles";
import { useNavigate } from "react-router-dom";
import Api from "../Apis/Api";
import { toast } from "react-toastify";

const LogoutPopup = ({ handlePopup }) => {
  const navigate = useNavigate(); // ✅ useNavigate added here

  const handleLogout = async () => {
    try {
      const response = await Api.postWithtoken("auth/logout");
      toast.success("Successfully logged out");
      localStorage.removeItem("UserToken");
      localStorage.removeItem("UserId");
      localStorage.removeItem("userRole");

      handlePopup(); 
      navigate("/login");
    } catch (error) {
      toast.error("Logout failed. Please try again.");
      handlePopup(); 
      navigate("/login");
    }
  };

  return (
    <div className="main-popup logout-popup">
      <div className="lm-outer">
        <div className="lm-inner">
          <div className="popup-inner">
            <div className="card">
              <div className="card-body">
                <div className="logoutpopup-main">
                  <span>
                    <SvgLogoutIcon />
                  </span>
                  <h4>Logout</h4>
                  <p>Are you sure you want to logout?</p>
                  <div className="logout-btn">
                    <button className="btn btn-secondary" onClick={handlePopup}>
                      Cancel
                    </button>
                    <button className="btn btn-primary" onClick={handleLogout}>
                      Logout
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="popup-overlay" onClick={handlePopup}></div>
    </div>
  );
};

export default LogoutPopup;
