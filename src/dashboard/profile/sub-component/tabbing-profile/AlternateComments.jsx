import React, { useState, useEffect } from "react";
import {
  ExpertImage1,
} from "../../../../assets/images";
import {
  SvgDashContributorsIcon,
  SvgDashExpertIcon,
  SvgDashInnovatorIcon,
  SvgDashPremiumIcon,
} from "../../../../assets/svg-files/SvgFiles";
import RareRatingPopup from "../../../../helper/RareRatingPopup";
import ReplyComment from "../../../home/ReplyComment";
import OtherPostKabab from "../../../../helper/OtherPostKabab";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchPosts,
  resetPosts,
  updateFollowStatus,
} from "../../../../Redux-store/Slices/AlternativefeedSlice";
import { followUser } from "../../../../Redux-store/Slices/FollowerListSlice";

const AlternateComments = () => {
  const dispatch = useDispatch();
  const { posts, loading, error } = useSelector((state) => state.AlternativeFeed);
  const userId = localStorage.getItem("UserId");

  const [isExpanded, setIsExpanded] = useState({});
  const [showRareRatingPopup, setRareRatingPopup] = useState(false);
  const [selectedPostId, setSelectedPostId] = useState(null);
  const [isStatVisible, setIsStatVisible] = useState({});

  const imageBaseUrl = import.meta.env.VITE_IMAGEURL;

  // ✅ Load posts only once (no infinite scroll)
  useEffect(() => {
    dispatch(resetPosts());
    dispatch(fetchPosts({ page: 1, limit: 20 }));
  }, [dispatch]);

  const toggleReadMore = (id) =>
    setIsExpanded((prev) => ({ ...prev, [id]: !prev[id] }));

  const toggleStatVisibility = (id) =>
    setIsStatVisible((prev) => ({ ...prev, [id]: !prev[id] }));

  const handleFollowToggle = (id, followedByCurrentUser) => {
    dispatch(followUser(id)).then((response) => {
      if (response.meta.requestStatus === "fulfilled") {
        const updatedFollowStatus =
          response.payload?.followed ?? !followedByCurrentUser;
        dispatch(
          updateFollowStatus({ userId: id, followedByCurrentUser: updatedFollowStatus })
        );
      }
    });
  };

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  const getMediaType = (url) => {
    if (url.includes(".mp4")) return "video";
    if (url.includes(".mp3")) return "audio";
    return "image";
  };

  const handleRareRatingPopupToggle = (postId = null) => {
    setRareRatingPopup(!showRareRatingPopup);
    setSelectedPostId(postId);
  };

  return (
    <div className="authpost-main">
      {posts.map((post) => (
        <div className="post" key={post.id}>
          <div className="post-header">
            <div className="post-user">
              <span
                style={{
                  backgroundImage: `url(${
                    post.user.profileImage
                      ? imageBaseUrl + post.user.profileImage
                      : ExpertImage1
                  })`,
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
                  {(!userId || userId !== post.user.id) && (
                    <em
                      className="post-followlink"
                      onClick={() =>
                        handleFollowToggle(
                          post.user.id,
                          post.user.followedByCurrentUser
                        )
                      }
                      style={{ cursor: "pointer" }}
                    >
                      {post.user.followedByCurrentUser ? "Following" : "Follow"}
                    </em>
                  )}
                </div>
              </div>
            </div>
            <OtherPostKabab />
          </div>

          {/* Media Section */}
          <div className="grid-imagemain">
            {post.postMedia.slice(0, 3).map((media, index) => {
              const mediaType = getMediaType(media);
              return (
                <div
                  key={index}
                  className={`grid-image ${
                    post?.postMedia.length == 1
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
                    </video>
                  )}
                  {mediaType === "audio" && (
                    <audio controls style={{ width: "100%" }}>
                      <source
                        src={`${imageBaseUrl + media}`}
                        type="audio/mpeg"
                      />
                    </audio>
                  )}
                  {index === 2 && post.postMedia.length > 3 && (
                    <div className="overlay">
                      +{post.postMedia.length - 3}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Content */}
          <div className="post-content">
            <h3 className="post-title">{post.postTitle}</h3>
            <span className="postdomain-badge">{post?.domain?.domainTitle}</span>
            <p
              className={`post-description ${
                isExpanded[post.id] ? "expanded" : ""
              }`}
            >
              {post.description}
            </p>
            <Link
              to={`/home/post-detail/${post.id}`}
              className="post-readmore"
              onClick={() => toggleReadMore(post.id)}
            >
              Read more
            </Link>
          </div>

          {/* Ratings */}
          <div className="post-stats">
            <div
              className="post-stat"
              onClick={() => handleRareRatingPopupToggle(post.id)}
            >
              <strong>Reach:</strong>{" "}
              {post?.ratingSummary?.averageFields?.reach}/10
            </div>
            <div
              className="post-stat"
              onClick={() => handleRareRatingPopupToggle(post.id)}
            >
              <strong>Affordability:</strong>{" "}
              {post?.ratingSummary?.averageFields?.affordability}/10
            </div>
            <div
              className="post-stat"
              onClick={() => handleRareRatingPopupToggle(post.id)}
            >
              <strong>Rationality:</strong>{" "}
              {post?.ratingSummary?.averageFields?.relationality}/10
            </div>
            <div
              className="post-stat"
              onClick={() => handleRareRatingPopupToggle(post.id)}
            >
              <strong>Exclusivity:</strong>{" "}
              {post?.ratingSummary?.averageFields?.exclusivity}/10
            </div>
            <div
              className="post-stat post-total"
              onClick={() => handleRareRatingPopupToggle(post.id)}
            >
              <strong>Total:</strong> {post?.ratingSummary?.averageRating}/40
            </div>
          </div>

          {/* Replies */}
          <div
            className="replay-icon"
            onClick={() => toggleStatVisibility(post.id)}
            style={{ cursor: "pointer" }}
          >
            <p>{post.replies} Replies</p>
          </div>
          {isStatVisible[post.id] && <ReplyComment postId={post.id} />}
        </div>
      ))}

      {showRareRatingPopup && (
        <RareRatingPopup
          postId={selectedPostId}
          handlePopup={handleRareRatingPopupToggle}
        />
      )}
    </div>
  );
};

export default AlternateComments;
