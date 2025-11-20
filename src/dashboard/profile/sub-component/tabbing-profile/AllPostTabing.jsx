import React, { useState, useEffect, useRef } from "react";
import { ExpertImage1 } from "../../../../assets/images";
import {
  SvgDashContributorsIcon,
  SvgDashExpertIcon,
  SvgDashInnovatorIcon,
  SvgDashPremiumIcon,
} from "../../../../assets/svg-files/SvgFiles";
import KababDropdown from "../../../../helper/KababDropdown";
import RareRatingPopup from "../../../../helper/RareRatingPopup";
import ReplyComment from "../../../home/ReplyComment";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import SubscriptionPopup from "../../../../helper/SubscriptionPopup";

import {
  fetchMyPosts,
  fetchUserPosts,  // Add this import
  setPage,
  deletePost,
  resetPosts,
  resetUserPosts  // Add this import
} from "../../../../Redux-store/Slices/ProfileAllPostSlice";
import { followUser } from "../../../../Redux-store/Slices/FollowerListSlice";
import { toast } from "react-toastify";
import { setIdeaForm } from "../../../../Redux-store/Slices/PaidPostSlice";
const AllPostTabing = () => {
  const dispatch = useDispatch();
  const { userId } = useParams();
  const {
    posts,
    userPosts,
    loading,
    userPostsLoading,
    error,
    userPostsError,
    page,
    userPage,
    totalPosts,
    userTotalPosts,
    deletingPostIds,
    message
  } = useSelector((state) => state.profileALlPost);

  // Determine which posts to display
  const displayPosts = userId ? userPosts : posts;
  const displayTotal = userId ? userTotalPosts : totalPosts;
  const displayLoading = userId ? userPostsLoading : loading;
  const displayError = userId ? userPostsError : error;
  const currentPage = userId ? userPage : page;
  const localUserId = localStorage.getItem("UserId");
  console.log("post", posts)
  const [isExpanded, setIsExpanded] = useState({});
  const [showRareRatingPopup, setRareRatingPopup] = useState(false);
  const [isStatVisible, setIsStatVisible] = useState({});
  const [selectedPostId, setSelectedPostId] = useState(null);
  const [showSponsorPopup, setShowSponsorPopup] = useState(false);
  const [selectedSponsorPostId, setSelectedSponsorPostId] = useState(null);

  const loaderRef = useRef(null);

  const imageBaseUrl = import.meta.env.VITE_IMAGEURL;

  // ✅ Reset posts on first load
  useEffect(() => {
    if (userId) {
      dispatch(resetUserPosts());
      dispatch(fetchUserPosts({
        userId,
        page: 1,
        limit: 20,
        searchText: "",
        postType: ""
      }));
    } else {
      dispatch(resetPosts());
      dispatch(fetchMyPosts({
        page: 1,
        limit: 20,
        searchText: "",
        postType: ""
      }));
    }
  }, [dispatch, userId]);

  // ✅ Infinite Scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting &&
          displayPosts.length < displayTotal &&
          !displayLoading) {
          const nextPage = currentPage + 1;

          if (userId) {
            dispatch(fetchUserPosts({
              userId,
              page: nextPage,
              limit: 20,
              searchText: "",
              postType: ""
            }));
          } else {
            dispatch(fetchMyPosts({
              page: nextPage,
              limit: 20,
              searchText: "",
              postType: ""
            }));
          }

          dispatch(setPage(nextPage));
        }
      },
      { rootMargin: "100px", threshold: 0.1 }
    );

    if (loaderRef.current) observer.observe(loaderRef.current);
    return () => observer.disconnect();
  }, [dispatch, currentPage, displayPosts.length, displayTotal, displayLoading, userId]);

  // Handle messages and errors
  useEffect(() => {
    if (message) {
      if (userId) {
        dispatch(fetchUserPosts({
          userId,
          page: 1,
          limit: 20,
          searchText: "",
          postType: ""
        }));
      } else {
        dispatch(fetchMyPosts({
          page: 1,
          limit: 20,
          searchText: "",
          postType: ""
        }));
      }
    }
    if (displayError) {
      toast.error(displayError);
    }
  }, [message, displayError, dispatch, userId]);

  const handleRareRatingPopupToggle = (postId = null) => {
    setRareRatingPopup(!showRareRatingPopup);
    setSelectedPostId(postId);
  };


  const handleSponsorPopupToggle = (postId = null) => {
    setShowSponsorPopup(!showSponsorPopup);
    setSelectedSponsorPostId(postId);
    dispatch(setIdeaForm({ postId: postId })); // ✅ Store postId in Redux
  };

  const toggleReadMore = (id) => setIsExpanded((prev) => ({ ...prev, [id]: !prev[id] }));
  const toggleStatVisibility = (id) => setIsStatVisible((prev) => ({ ...prev, [id]: !prev[id] }));
  const handleFollowClick = (userId) => dispatch(followUser(userId));

  const getMediaType = (media) => {
    if (media.includes(".mp4")) return "video";
    if (media.includes(".mp3")) return "audio";
    return "image";
  };

  if (loading && page === 1) return <p>Loading...</p>;
  if (error && !posts.length) return <p>Error: {error}</p>;

  return (
    <>
      <div className="authpost-main">
        {displayPosts.map((post) => (
          <div
            className="post"
            key={post.id}
            style={{ opacity: deletingPostIds.includes(post.id) ? 0.5 : 1 }}
          >
            <div className="post-header">
              <div className="post-user">
                <span
                  style={{
                    backgroundImage: `url(${post.user.profileImage ? imageBaseUrl + post.user.profileImage : ExpertImage1})`,
                  }}
                  alt="avatar"
                />
                <div className="posttp-title">
                 

                  <div className="post-name">
                    <p className="post-username">{`${post.user.firstName} ${post.user.lastName}`}</p>
                    {post?.user?.userTage === "EXPERT" ? (
                      <SvgDashExpertIcon />
                    ) : post?.user?.userTage === "PREMIUM" ? (
                      <SvgDashPremiumIcon />
                    ) : post?.user?.userTage === "CONTRIBUTOR" ? (
                      <SvgDashContributorsIcon />
                    ) : post?.user?.userTage === "INNOVATOR" ? (
                      <SvgDashInnovatorIcon />
                    ) : null}
                  </div>
                  
                  
                  <div className="post-weekslist">
                    <p>{new Date(post.createdAt).toDateString()}</p>
                    {/* <em className="post-followlink" onClick={() => handleFollowClick(post.user.id)} style={{ cursor: "pointer" }}>
                      Follow
                    </em> */}
                  </div>
                </div>
              </div>
              {post.user.id === localUserId && (
                <KababDropdown
                  deleteId={post.id}
                  onDelete={() => dispatch(deletePost({ postId: post.id }))}
                  isDeleting={deletingPostIds.includes(post.id)}
                />
              )}
            </div>

            <div className="grid-imagemain pofile-imagemain">
              {post.postMedia.slice(0, 3).map((media, index) => {
                const mediaType = getMediaType(media);
                return (
                  <div
                    key={index}
                    className={`grid-image ${post?.postMedia.length == 1
                      ? "full-width"
                      : post.postMedia.length == 2
                        ? `half-width half-${index + 1}`
                        : `item-${index + 1}`
                      }`}
                  >
                    {mediaType === "image" && (
                      <div
                        style={{
                          backgroundImage: `url("${imageBaseUrl + media}")`,
                          width: "100%",
                          height: "100%",
                        }}
                      />
                    )}
                    {mediaType === "video" && (
                      <video
                        controls
                        width="100%"
                        height="100%"
                        style={{ objectFit: "cover" }}
                      >
                        <source src={`${imageBaseUrl + media}`} type="video/mp4" />
                        Your browser does not support the video tag.
                      </video>
                    )}

                    {mediaType === "audio" && (
                      <audio
                        controls
                        style={{ width: "100%" }}
                      >
                        <source src={`${imageBaseUrl + media}`} type="audio/mpeg" />
                        Your browser does not support the audio element.
                      </audio>
                    )}

                    {index === 2 && post.postMedia.length > 3 && (
                      <div className="overlay">+{post.postMedia.length - 3}</div>
                    )}
                  </div>
                );
              })}

             <div className="sponser-btn" style={{marginRight:"130px"}}>
                    <span>
                      {post.isApproved === "PENDING" ? "Pending" : "Approved"}
                    </span>

                  </div>
              <div
                className="sponser-btn"
                onClick={() => {
                  if (post.postType === "NORMALPOST") {
                    handleSponsorPopupToggle(post.id);
                  }
                }}
              >
                <span>
                  {post.postType === "NORMALPOST"
                    ? "Sponsor Now"
                    : post.postType === "SPONSOR"
                      ? "Sponsored post"
                      : post.postType === "PREMIUM"
                        ? "Premium post"
                        : ""}
                </span>
              </div>


            </div>

            <div className="post-content">
              <h3 className="post-title">{post.postTitle}</h3>
              <span className="postdomain-badge">{post.domain.domainTitle}</span>
              <p className={`post-description ${isExpanded[post.id] ? "expanded" : ""}`}>
                {post.description}
              </p>
              <Link to={`/home/post-detail/${post.id}`} className="post-readmore" onClick={() => toggleReadMore(post.id)}>
                Read more
              </Link>
            </div>

            <div className="post-stats">
              <div
                className="post-stat"
                onClick={() => handleRareRatingPopupToggle(post.id)}
                style={{ display: "flex", alignItems: "center" }}
              >
                <strong>Reach:</strong> {post?.ratingSummary?.averageFields?.reach}/10{" "}
                <svg width="11" height="11" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M2.50561 10.7304L3.35273 7.10071L0.536041 4.66044L4.24631 4.33936L5.6994 0.916016L7.15249 4.33867L10.8621 4.65976L8.04539 7.10003L8.8932 10.7297L5.6994 8.80316L2.50561 10.7304Z"
                    fill="#050505"
                  />
                </svg>
              </div>
              <div
                className="post-stat"
                onClick={() => handleRareRatingPopupToggle(post.id)}
                style={{ display: "flex", alignItems: "center" }}
              >
                <strong>Affordability:</strong> {post?.ratingSummary?.averageFields?.affordability}/10{" "}
                <svg width="11" height="11" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M2.50561 10.7304L3.35273 7.10071L0.536041 4.66044L4.24631 4.33936L5.6994 0.916016L7.15249 4.33867L10.8621 4.65976L8.04539 7.10003L8.8932 10.7297L5.6994 8.80316L2.50561 10.7304Z"
                    fill="#050505"
                  />
                </svg>
              </div>
              <div
                className="post-stat"
                onClick={() => handleRareRatingPopupToggle(post.id)}
                style={{ display: "flex", alignItems: "center" }}
              >
                <strong>Rationality:</strong> {post?.ratingSummary?.averageFields?.relationality}/10{" "}
                <svg width="11" height="11" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M2.50561 10.7304L3.35273 7.10071L0.536041 4.66044L4.24631 4.33936L5.6994 0.916016L7.15249 4.33867L10.8621 4.65976L8.04539 7.10003L8.8932 10.7297L5.6994 8.80316L2.50561 10.7304Z"
                    fill="#050505"
                  />
                </svg>
              </div>
              <div
                className="post-stat"
                onClick={() => handleRareRatingPopupToggle(post.id)}
                style={{ display: "flex", alignItems: "center" }}
              >
                <strong>Exclusivity:</strong> {post?.ratingSummary?.averageFields?.exclusivity}/10{" "}
                <svg width="11" height="11" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M2.50561 10.7304L3.35273 7.10071L0.536041 4.66044L4.24631 4.33936L5.6994 0.916016L7.15249 4.33867L10.8621 4.65976L8.04539 7.10003L8.8932 10.7297L5.6994 8.80316L2.50561 10.7304Z"
                    fill="#050505"
                  />
                </svg>
              </div>
              <div
                className="post-stat post-total"
                onClick={() => handleRareRatingPopupToggle(post.id)}
                style={{ display: "flex", alignItems: "center" }}
              >
                <strong>Total:</strong> {post?.ratingSummary?.averageRating}/40{" "}
                <svg width="11" height="11" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M2.50561 10.7304L3.35273 7.10071L0.536041 4.66044L4.24631 4.33936L5.6994 0.916016L7.15249 4.33867L10.8621 4.65976L8.04539 7.10003L8.8932 10.7297L5.6994 8.80316L2.50561 10.7304Z"
                    fill="#050505"
                  />
                </svg>
              </div>
            </div>

            <div className="replay-icon" onClick={() => toggleStatVisibility(post.id)} style={{ cursor: "pointer", display: "flex", alignItems: "center" }}>
              <span>{/* Your SVG Here */}</span>
              <p>{post.replies} Replies</p>
            </div>

            {isStatVisible[post.id] && <ReplyComment postId={post.id} />}
          </div>
        ))}

        {displayPosts.length < displayTotal && (
          <div ref={loaderRef} style={{ textAlign: "center", padding: "10px" }}>
            {displayLoading ? "Loading more..." : "Scroll to load more"}
          </div>
        )}
      </div>

      {showRareRatingPopup && <RareRatingPopup postId={selectedPostId} handlePopup={handleRareRatingPopupToggle} />}
      {showSponsorPopup && (
        <SubscriptionPopup
          postId={selectedSponsorPostId}
          handlePopup={handleSponsorPopupToggle}
        />
      )}

    </>
  );
};

export default AllPostTabing;
