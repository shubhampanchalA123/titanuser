import React from "react";
import {
  SvgFavrateIcon,
  SvgMassageIcon,
  SvgShareIcon,
  SvgDislikeIcon,
} from "../../../assets/svg-files/SvgFiles";
import { useDispatch } from "react-redux";
import {
  toggleBlogLike,
  updateBlogLikeStatus,
} from "../../../Redux-store/Slices/FeaturedBlogeStorySlice";

const DetailBannerSection = ({ detail }) => {
  const IMAGEURL = import.meta.env.VITE_IMAGEURL;
  const dispatch = useDispatch();

  const handleToggleLike = () => {
    if (detail?.id) {
      const newLikeStatus = !detail.likedByCurrentUser;
      const newLikeCount = newLikeStatus
        ? detail.totalLikes + 1
        : detail.totalLikes - 1;

      // ✅ Call API to toggle like
      dispatch(toggleBlogLike(detail.id));

      // ✅ Optimistically update Redux store
      dispatch(
        updateBlogLikeStatus({
          blogId: detail.id,
          likedByCurrentUser: newLikeStatus,
          totalLikes: newLikeCount,
        })
      );
    }
  };

  return (
    <section className="detailbanner-section">
      <div className="container">
        <div className="detailbanner-image">
          <span
            style={{
              backgroundImage: `url(${IMAGEURL + detail?.blogImage})`,
            }}
          ></span>
        </div>

        <div className="detailprofile">
          <h3>{detail?.authorName || "N/A"}</h3>

          <div className="detailsocail-list">
            <ul>
              <li>
                <div className="detail-socail">
                  <span onClick={handleToggleLike}>
                    {detail?.likedByCurrentUser ? (
                      <SvgFavrateIcon />
                    ) : (
                      <SvgDislikeIcon />
                    )}
                  </span>
                  <p>{detail?.totalLikes || 0}</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DetailBannerSection;
