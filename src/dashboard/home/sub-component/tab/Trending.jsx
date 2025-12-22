import React, { useState, useEffect, useRef } from "react";
import {
  ExpertImage1,
  FeaturedImage1,
  FeaturedImage2,
  FeaturedImage3,
} from "../../../../assets/images";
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
import { fetchTrandingPosts, setPage, resetPosts, updateFollowStatus } from "../../../../Redux-store/Slices/TreadingPostSlice";
import { followUser } from "../../../../Redux-store/Slices/FollowerListSlice";
import { useNavigate } from "react-router-dom";

const Trending = () => {
  const navigate = useNavigate();

  const dispatch = useDispatch();
  const userId = localStorage.getItem("UserId");
  const { posts, loading, error, page, totalPosts } = useSelector((state) => state.trendingPosts);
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

  console.log(searchText);

  useEffect(() => {
    if (searchContext == "trending" && page === 1) {
      dispatch(resetPosts());
      setShouldFetch(true);
    }
  }, [dispatch, page, searchContext, searchText, domainId]);


  useEffect(() => {
    if (shouldFetch) {
      dispatch(fetchTrandingPosts({ page, limit: 20, searchText, domainId }));
      setShouldFetch(false); // reset flag
    }
  }, [shouldFetch, dispatch, page, searchText, domainId]);



  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && posts.length < totalPosts && !loading) {
          const nextPage = page + 1;
          dispatch(fetchTrandingPosts({ page: nextPage, limit: 20, searchText, domainId })).then(() =>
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

  const handleFollowToggle = (id, followedByCurrentUser) => {
    dispatch(followUser(id)).then((response) => {

      console.log(response)
      if (response.meta.requestStatus === "fulfilled") {
        // Use the followed status from the API response
        const updatedFollowStatus = response.payload?.followed ?? !followedByCurrentUser;

        console.log(updatedFollowStatus)
        dispatch(updateFollowStatus({ userId: id, followedByCurrentUser: updatedFollowStatus }));
      }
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
                        handleFollowToggle(post.user.id, post.user.followedByCurrentUser);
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
                      style={{ backgroundImage: `url("${imageBaseUrl + media}")`, width: "100%", height: "100%" }}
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
              <svg width="20" height="14" viewBox="0 0 20 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M19.761 12.2809C19.8839 12.1578 19.964 12.0006 19.9904 11.8313C20.0169 11.6619 19.9882 11.4888 19.9084 11.3359L19.0798 9.75245C18.157 7.98554 16.747 6.50116 15.0065 5.46414C13.266 4.42712 11.2631 3.87805 9.22012 3.87791H8.76216C8.73316 3.26978 8.69575 2.66205 8.64994 2.05489L8.57286 1.02305C8.55853 0.832486 8.49339 0.648794 8.38382 0.489964C8.27425 0.331135 8.12401 0.202614 7.94781 0.116987C7.77161 0.0313599 7.57548 -0.00843811 7.37865 0.00149076C7.18181 0.0114196 6.99101 0.0707349 6.82492 0.173628C4.42658 1.65916 2.34158 3.57333 0.681067 5.81411L0.159633 6.51849C0.0558333 6.6586 0 6.82674 0 6.99924C0 7.17174 0.0558333 7.33989 0.159633 7.48L0.681067 8.18327C2.34147 10.4244 4.42647 12.339 6.82492 13.8249C7.5504 14.2754 8.50938 13.8084 8.57286 12.9754L8.64994 11.9425C8.70435 11.2187 8.74705 10.4935 8.77803 9.76674C11.2531 9.69544 13.7114 10.1826 15.9591 11.1898L18.793 12.4579C18.9532 12.5296 19.1325 12.5512 19.3059 12.5197C19.4794 12.4882 19.6385 12.4051 19.761 12.282M17.2559 9.95465L16.6721 9.69421C13.9275 8.46611 10.9044 7.93916 7.89046 8.16349C7.68118 8.17914 7.48528 8.26929 7.34045 8.41658C7.19563 8.56386 7.11214 8.75788 7.10604 8.96127C7.07733 9.91728 7.02669 10.8718 6.95415 11.8249L6.94735 11.9205C5.06047 10.6296 3.40922 9.04221 2.06173 7.22396L1.89624 6.99869L2.06173 6.77562C3.40913 4.95698 5.06038 3.36926 6.94735 2.07796L6.95415 2.17357C7.01838 3.02482 7.06561 3.87681 7.09584 4.72953C7.1032 4.94331 7.196 5.14595 7.35465 5.29461C7.5133 5.44328 7.72535 5.52633 7.946 5.52621H9.22012C10.8401 5.52618 12.4324 5.9341 13.8408 6.71002C15.2493 7.48594 16.4257 8.60324 17.2547 9.95245"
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

export default Trending; 