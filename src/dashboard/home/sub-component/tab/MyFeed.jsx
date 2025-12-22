import React, { useState, useEffect, useRef } from "react";
import {
  ExpertImage1,
  FeaturedImage1,
  FeaturedImage2,
  FeaturedImage3,
} from "../../../../assets/images";
import { useNavigate } from "react-router-dom";

import {
  SvgDashContributorsIcon,
  SvgDashExpertIcon,
  SvgDashInnovatorIcon,
  SvgDashPremiumIcon,
} from "../../../../assets/svg-files/SvgFiles";
import RareRatingPopup from "../../../../helper/RareRatingPopup";
import ReplyComment from "../../ReplyComment";
import OtherPostKabab from "../../../../helper/OtherPostKabab";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchMyFeedPosts,
  setPage,
  resetPosts,
  updateFollowStatus,
} from "../../../../Redux-store/Slices/myFeedPostSlice";
import { followUser } from "../../../../Redux-store/Slices/FollowerListSlice";

const MyFeed = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { posts, loading, error, page, totalPosts } = useSelector((state) => state.MyFeedPosts);
  const userId = localStorage.getItem("UserId");
  const [isExpanded, setIsExpanded] = useState({});
  const [showRareRatingPopup, setRareRatingPopup] = useState(false);
  const [isStatVisible, setIsStatVisible] = useState({});
  const [selectedPostId, setSelectedPostId] = useState(null);
  const [shouldFetch, setShouldFetch] = useState(false);

  const loaderRef = useRef(null);

  const imageBaseUrl = import.meta.env.VITE_IMAGEURL;
  const searchText = useSelector((state) => state.homeSearch.searchText);
  const searchContext = useSelector((state) => state.homeSearch.searchContext);
  const domainId = useSelector((state) => state.homeSearch.selectedDomainId);


  useEffect(() => {
    if (searchContext === "my-feed" && page === 1) {
      dispatch(resetPosts());
      setShouldFetch(true); // trigger fetch in next useEffect
    }
  }, [dispatch, page, searchContext, searchText, domainId]);

  useEffect(() => {
    if (shouldFetch) {
      dispatch(fetchMyFeedPosts({ page, limit: 20, searchText, domainId }));
      setShouldFetch(false); // reset flag
    }
  }, [shouldFetch, dispatch, page, searchText, domainId]);


  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && posts.length < totalPosts && !loading) {
          const nextPage = page + 1;
          dispatch(fetchMyFeedPosts({ page: nextPage, limit: 20, searchText, domainId })).then(() =>
            dispatch(setPage(nextPage))
          );
        }
      },
      { rootMargin: "100px", threshold: 0.1 }
    );
    if (loaderRef.current) observer.observe(loaderRef.current);
    return () => observer.disconnect();
  }, [dispatch, page, posts.length, totalPosts, loading]);

  // const handleRareRatingPopupToggle = () => setRareRatingPopup(!showRareRatingPopup);
  const toggleReadMore = (id) => setIsExpanded((prev) => ({ ...prev, [id]: !prev[id] }));
  const toggleStatVisibility = (id) => setIsStatVisible((prev) => ({ ...prev, [id]: !prev[id] }));

  const handleFollowClick = (userId, isFollowing) => {
    dispatch(followUser(userId)).then(() => {
      dispatch(updateFollowStatus({ userId, followedByCurrentUser: !isFollowing }));
    });
  };

  if (loading && page === 1) return <p>Loading...</p>;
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
            <div
              className="post-user"
              onClick={() => navigate(`/home/profile/${post.user.id}`)}
              style={{ cursor: "pointer" }}
            >
              <span
                style={{
                  backgroundImage: `url(${post.user.profileImage ? imageBaseUrl + post.user.profileImage : ExpertImage1})`,
                }}
                alt="avatar"
              />
              <div className="posttp-title">
                <div className="post-name">
                  <p
                    className="post-username"
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate(`/home/profile/${post.user.id}`);
                    }}
                    style={{ cursor: "pointer" }}
                  >
                    {`${post.user.firstName} ${post.user.lastName}`}
                  </p>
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
                      onClick={(e) => {
                        e.stopPropagation();
                        handleFollowClick(post.user.id, post.user.followedByCurrentUser);
                      }}
                      style={{ cursor: "pointer" }}
                    >
                      {post.user.followedByCurrentUser ? "Following" : "Follow"}
                    </em>
                  )}
                </div>
              </div>
            </div>
            <OtherPostKabab  userId={post.user.id}/>
          </div>

          <div className="grid-imagemain">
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
          </div>

          <div className="post-content">
            <h3 className="post-title">{post.postTitle}</h3>
            <span className="postdomain-badge">{post?.domain?.domainTitle}</span>
            <p className={`post-description ${isExpanded[post.id] ? "expanded" : ""}`}>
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

          <div
            className="replay-icon"
            onClick={() => toggleStatVisibility(post.id)}
            style={{ cursor: "pointer", display: "flex", alignItems: "center" }}
          >
            <span>
              <svg width="20" height="14" viewBox="0 0 20 14" fill="none">
                <path
                  d="M19.7 12.3c.1-.1.2-.3.2-.5.03-.2 0-.4-.1-.6l-.8-1.6c-.9-1.8-2.3-3.2-4-4.2-1.7-1-3.7-1.6-5.7-1.6h-.5l-.1-1.3L8.5 1c0-.2-.1-.4-.2-.5-.1-.2-.3-.3-.5-.4-.2-.1-.4-.1-.6 0-.2.01-.4.08-.6.2-2.4 1.5-4.5 3.5-6 5.7l-.5.7c-.1.1-.2.3-.2.5 0 .2.1.4.2.5l.5.7c1.5 2.2 3.6 4.2 6 5.7.7.4 1.6-.1 1.7-.9l.1-1.3c.1-.7.1-1.4.2-2.1 2.5-.1 5 .4 7.2 1.5l2.8 1.3c.2.1.4.1.6.1.2 0 .4-.1.6-.3ZM17.2 10l-.6-.3c-2.7-1.2-5.7-1.8-8.7-1.6-.2 0-.5.1-.6.3-.1.2-.2.4-.2.6 0 .9-.1 1.8-.2 2.7l-.1.1c-1.9-1.3-3.5-3-4.8-4.8l-.2-.2.2-.2c1.3-1.9 2.9-3.5 4.8-4.8l.1.1c.1.9.1 1.8.1 2.7 0 .2.1.5.3.6.1.2.3.3.5.3h1.3c1.6 0 3.2.4 4.6 1.1 1.4.7 2.6 1.7 3.4 2.9Z"
                  fill="white"
                />
              </svg>
            </span>
            <p>{post.replies} Replies</p>
          </div>

          {isStatVisible[post.id] && <ReplyComment postId={post.id} />}
        </div>
      ))}

      {showRareRatingPopup && <RareRatingPopup postId={selectedPostId} handlePopup={handleRareRatingPopupToggle} />}

      {posts.length < totalPosts && (
        <div ref={loaderRef} style={{ textAlign: "center", padding: "10px" }}>
          Loading more...
        </div>
      )}
    </div>
  );
};

export default MyFeed;
