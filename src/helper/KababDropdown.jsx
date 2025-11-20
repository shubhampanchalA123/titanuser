import React, { useEffect, useRef, useState } from "react";
import {
  SvgAchiveIcon,
  SvgDeleteIcon,
  SvgEditIcon,
} from "../assets/svg-files/SvgFiles";
import { Link } from "react-router-dom";
import EditPostPopup from "./EditPostPopup";
import DeletePopup from "./DeletePopup";
import { useDispatch } from "react-redux";
import { archivePost } from "../Redux-store/Slices/ProfileAllPostSlice";
import { toast } from "react-toastify";
const KababDropdown = ({ deleteId, onDelete, isDeleting }) => {
  const [showProfile, setShowProfile] = useState(false);
  const selectRef = useRef();
 const dispatch = useDispatch();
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

  const [showEditPostPopup, setEditPostPopup] = useState(false);
  const [showDeletePopup, setDeletePopup] = useState(false);

  const handleEditPostPopupToggle = () => {
    setEditPostPopup((prev) => !prev);
    setShowProfile(false);
  };

  const handleDeletePopupToggle = () => {
    setDeletePopup((prev) => !prev);
    setShowProfile(false);
  };


 const handleArchivPopupToggle = () => {
    dispatch(archivePost({ postId: deleteId }))
      .unwrap()
      .then((res) => {
        toast.success("Your post has been moved to archive.");
      })
      .catch((err) => {
        toast.error(err?.message || "Failed to archive post.");
      });

    setShowProfile(false);
  };
  return (
    <>
      <div className="kababa-main" ref={selectRef}>
        <div className="post-menu" onClick={() => setShowProfile((p) => !p)}>
          •••
        </div>
        {showProfile && (
          <div className="profile-dropdown-box">
            <ul>
              {/* <li>
                <Link to="/home/profile" onClick={handleEditPostPopupToggle}>
                  <SvgEditIcon />
                  Edit Post
                </Link>
              </li> */}
              <li>
                <Link to="#" onClick={handleArchivPopupToggle}>
                  <SvgAchiveIcon />
                  Archive
                </Link>
              </li>
              <li>
                <Link
                  to="#"
                  onClick={handleDeletePopupToggle}
                  style={{ pointerEvents: isDeleting ? "none" : "auto", opacity: isDeleting ? 0.5 : 1 }}
                >
                  <SvgDeleteIcon />
                  {isDeleting ? "Deleting..." : "Delete Post"}
                </Link>
              </li>
            </ul>
          </div>
        )}
      </div>

      {showEditPostPopup && (
        <EditPostPopup handlePopup={handleEditPostPopupToggle} />
      )}

      {showDeletePopup && (
        <DeletePopup
          handlePopup={handleDeletePopupToggle}
          onConfirm={() => onDelete(deleteId)}
        />
      )}
    </>
  );
};

export default KababDropdown;