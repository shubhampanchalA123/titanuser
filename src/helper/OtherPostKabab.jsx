import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { SvgBlockIcon } from "../assets/svg-files/SvgFiles";
import Api from "../Apis/Api";
import { toast } from "react-toastify";

const OtherPostKabab = ({ userId }) => {
  const [showProfile, setShowProfile] = useState(false);
  const selectRef = useRef();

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
  }, []);

  // ✅ Block user API call
  const handleBlockUser = async (e) => {
    e.preventDefault(); // 👈 Link ka default navigation rokna
    try {
      const payload = {
        targetUserId: userId,
        isBlocked: true,
      };

      const res = await Api.postWithtoken("user-block-report/action", payload);

      if (res?.status) {
        toast.success("User has been blocked successfully 🚫");
        setShowProfile(false);
      } else {
        toast.error(res?.message || "Failed to block user ❌");
      }
    } catch (error) {
      console.error("Error blocking user:", error);
      toast.error("Something went wrong. Please try again later ⚠️");
    }
  };

  return (
    <div className="kababa-main" ref={selectRef}>
      <div className="post-menu" onClick={() => setShowProfile((p) => !p)}>
        •••
      </div>
      {showProfile && (
        <div className="profile-dropdown-box">
          <ul>
            <li>
              <Link to="#" onClick={handleBlockUser}>
                <SvgBlockIcon />
                Block
              </Link>
            </li>
            {/* Future ke liye report option yaha add kar sakte ho */}
          </ul>
        </div>
      )}
    </div>
  );
};

export default OtherPostKabab;
