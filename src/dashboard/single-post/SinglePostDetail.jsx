import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { ExpertImage1 } from "../../assets/images";
import OtherPostKabab from "../../helper/OtherPostKabab";
import RareRatingPopup from "../../helper/RareRatingPopup";
import ReplyComment from "../home/ReplyComment";
import { fetchPostById, updateFollowStatus } from "../../Redux-store/Slices/postSlice";
import { followUser } from "../../Redux-store/Slices/FollowerListSlice";
import moment from "moment";
import MediaPopup from "../../helper/MediaPopup";
import {
  SvgDashContributorsIcon,
  SvgDashExpertIcon,
  SvgDashInnovatorIcon,
  SvgDashPremiumIcon,
} from "../../assets/svg-files/SvgFiles";

// Mapping object for userTage to SVG icons
const badgeMapping = {
  CONTRIBUTORS: <SvgDashContributorsIcon />,
  EXPERT: <SvgDashExpertIcon />,
  INNOVATOR: <SvgDashInnovatorIcon />,
  PREMIUM: <SvgDashPremiumIcon />,
};


const SinglePostDetail = () => {
  const { postId } = useParams();
  const dispatch = useDispatch();
    const navigate = useNavigate();

  const { selectedPost, loading, error } = useSelector((state) => state.postData);

  console.log(selectedPost)
  const [isExpanded, setIsExpanded] = useState(false);
  const [showRareRatingPopup, setShowRareRatingPopup] = useState(false);
  const [activeStat, setActiveStat] = useState(null);
  const [isStatVisible, setIsStatVisible] = useState(false);
  const [showExtraMedia, setShowExtraMedia] = useState(false);

  const imageBaseUrl = import.meta.env.VITE_IMAGEURL;


  console.log("Selected Post:", selectedPost);
  useEffect(() => {
    if (postId) {
      dispatch(fetchPostById(postId));
    }
  }, [dispatch, postId]);

  const handleFollowToggle = (e) => {
    e.stopPropagation(); // Prevent user click navigation
    dispatch(followUser(selectedPost.user.id)).then((res) => {
      if (res.meta.requestStatus === "fulfilled") {
        const updatedStatus = res.payload?.followed ?? !selectedPost.user.followedByCurrentUser;
        dispatch(updateFollowStatus({ userId: selectedPost.user.id, followedByCurrentUser: updatedStatus }));
      }
    });
  };

  const handleRareRatingPopupToggle = (statName = null) => {
    setShowRareRatingPopup((prev) => !prev);
    setActiveStat(statName);
  };


  const handleUserClick = (e) => {
    // Only navigate if the click wasn't on the follow button
    if (!e.target.closest('.post-followlink') && selectedPost?.user?.id) {
      navigate(`/home/profile/${selectedPost.user.id}`);
    }
  };

  const toggleReadMore = () => setIsExpanded((prev) => !prev);
  const toggleStatVisibility = () => setIsStatVisible((prev) => !prev);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;
  if (!selectedPost) return <div>No post found</div>;

  const timeAgo = moment(selectedPost.createdAt).fromNow();
  const allMedia = selectedPost.postMedia || [];
  const extraMediaCount = allMedia.length > 3 ? allMedia.length - 3 : 0;

  // Determine media types (image, video, or audio)
  const mediaTypes = allMedia.map((media) => {
    const ext = media.split(".").pop().toLowerCase();
    if (["mp3", "wav", "ogg"].includes(ext)) return "audio";
    if (["mp4", "webm"].includes(ext)) return "video";
    return "image";
  });

  return (
    <>
      <div className="authpost-main">
        <div className="post">
          {/* Post Header */}
          <div className="post-header"
          onClick={handleUserClick}
            style={{ cursor: 'pointer' }}>
            <div className="post-user">
              <div
  className="avatar"
  style={{ 
    backgroundImage: `url(${selectedPost.user.profileImage ? imageBaseUrl + selectedPost.user.profileImage : ExpertImage1})`,
    width: "50px",        // Set your desired width
    height: "50px",       // Set your desired height
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    borderRadius: "50%",  // For circular avatar
    display: "inline-block"
  }}
/>
              <div className="posttp-title">
                <div className="post-name">
                  <p className="post-username">
                    {selectedPost.user
                      ? `${selectedPost.user.firstName} ${selectedPost.user.lastName}`
                      : "Unknown User"}
                  </p>
                          {selectedPost.user.userTage !== "NOTAG" && badgeMapping[selectedPost.user.userTage] && (
                  <span className="badge">{badgeMapping[selectedPost.user.userTage]}</span>
                )}
                </div>
                <div className="post-weekslist">
                  <p>{timeAgo}</p>
                  <em
                    className="post-followlink"
                    style={{ cursor: "pointer" }}
                    onClick={handleFollowToggle}
                  >
                    {selectedPost.user.followedByCurrentUser ? "Following" : "Follow"}
                  </em>
                </div>
              </div>
            </div>
            <OtherPostKabab />
          </div>

          {/* Post Media */}
          <div className="grid-imagemain">
            {allMedia.slice(0, 3).map((media, index) => {
              const ext = media.split(".").pop().toLowerCase();
              const isVideo = ["mp4", "webm"].includes(ext);
              const isAudio = ["mp3", "wav", "ogg"].includes(ext);
              const fullMediaUrl = `${imageBaseUrl}${media}`;


             
              return (
                <div
                  key={index}
                     className={`grid-image ${selectedPost?.postMedia.length == 1
                        ? "full-width"
                        : selectedPost.postMedia.length == 2
                          ? `half-width half-${index + 1}`
                          : `item-${index + 1}`
                      }`}
                  onClick={() => setShowExtraMedia(true)}
                  style={!isVideo && !isAudio ? { backgroundImage: `url("${fullMediaUrl}")` } : {}}
                >
                  {isVideo && (
                    <video
                      src={fullMediaUrl}
                      muted
                      preload="metadata"
                      style={{ width: "100%", height: "100%", objectFit: "cover" }}
                    />
                  )}
                  {isAudio && (
                    <div className="audio-container" style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#f0f0f0" }}>
                      <audio
                        src={fullMediaUrl}
                        controls
                        style={{ width: "90%", maxHeight: "50px" }}
                      />
                    </div>
                  )}
                  {index === 2 && extraMediaCount > 0 && (
                    <div className="overlay">+{extraMediaCount}</div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Post Content */}
          <div className="post-content">
            <h3 className="post-title">{selectedPost.postTitle || "No Title"}</h3>
            <span className="postdomain-badge">
              {selectedPost.domain?.domainTitle || "No Domain"}
            </span>
            <p className={`post-description ${isExpanded ? "expanded" : ""}`}>
              {selectedPost.description || "No description"}
            </p>
          </div>

        <div className="post-stats">
            <div
              className="post-stat"
              onClick={() => handleRareRatingPopupToggle(selectedPost.id)}
              style={{ display: "flex", alignItems: "center" }}
            >
              <strong>Reach:</strong> {selectedPost?.ratings?.averageFields?.reach}/10{" "}
              <svg width="11" height="11" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M2.50561 10.7304L3.35273 7.10071L0.536041 4.66044L4.24631 4.33936L5.6994 0.916016L7.15249 4.33867L10.8621 4.65976L8.04539 7.10003L8.8932 10.7297L5.6994 8.80316L2.50561 10.7304Z"
                  fill="#050505"
                />
              </svg>
            </div>
            <div
              className="post-stat"
              onClick={() => handleRareRatingPopupToggle(selectedPost.id)}
              style={{ display: "flex", alignItems: "center" }}
            >
              <strong>Affordability:</strong> {selectedPost?.ratings?.averageFields?.affordability}/10{" "}
              <svg width="11" height="11" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M2.50561 10.7304L3.35273 7.10071L0.536041 4.66044L4.24631 4.33936L5.6994 0.916016L7.15249 4.33867L10.8621 4.65976L8.04539 7.10003L8.8932 10.7297L5.6994 8.80316L2.50561 10.7304Z"
                  fill="#050505"
                />
              </svg>
            </div>
            <div
              className="post-stat"
              onClick={() => handleRareRatingPopupToggle(selectedPost.id)}
              style={{ display: "flex", alignItems: "center" }}
            >
              <strong>Rationality:</strong> {selectedPost?.ratings?.averageFields?.relationality}/10{" "}
              <svg width="11" height="11" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M2.50561 10.7304L3.35273 7.10071L0.536041 4.66044L4.24631 4.33936L5.6994 0.916016L7.15249 4.33867L10.8621 4.65976L8.04539 7.10003L8.8932 10.7297L5.6994 8.80316L2.50561 10.7304Z"
                  fill="#050505"
                />
              </svg>
            </div>
            <div
              className="post-stat"
              onClick={() => handleRareRatingPopupToggle(selectedPost.id)}
              style={{ display: "flex", alignItems: "center" }}
            >
              <strong>Exclusivity:</strong> {selectedPost?.ratings?.averageFields?.exclusivity}/10{" "}
              <svg width="11" height="11" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M2.50561 10.7304L3.35273 7.10071L0.536041 4.66044L4.24631 4.33936L5.6994 0.916016L7.15249 4.33867L10.8621 4.65976L8.04539 7.10003L8.8932 10.7297L5.6994 8.80316L2.50561 10.7304Z"
                  fill="#050505"
                />
              </svg>
            </div>
            <div
              className="post-stat post-total"
              onClick={() => handleRareRatingPopupToggle(selectedPost.id)}
              style={{ display: "flex", alignItems: "center" }}
            >
              <strong>Total:</strong> {selectedPost?.ratings?.averageRating}/40{" "}
              <svg width="11" height="11" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M2.50561 10.7304L3.35273 7.10071L0.536041 4.66044L4.24631 4.33936L5.6994 0.916016L7.15249 4.33867L10.8621 4.65976L8.04539 7.10003L8.8932 10.7297L5.6994 8.80316L2.50561 10.7304Z"
                  fill="#050505"
                />
              </svg>
            </div>
          </div>

          {/* Replies */}
          <div
            className="replay-icon"
            onClick={toggleStatVisibility}
            style={{ cursor: "pointer" }}
          >
            <p>{selectedPost.replies} Replies</p>
          </div>



          {isStatVisible && <ReplyComment postId={postId}/>}
          {showRareRatingPopup && (
            <RareRatingPopup
             postId={postId}
              stat={activeStat}
              handlePopup={handleRareRatingPopupToggle}
            />
          )}
        </div>
      </div>

      {/* Media Popup */}
      {showExtraMedia && (
        <MediaPopup
          mediaList={allMedia}
          mediaTypes={mediaTypes}
          onClose={() => setShowExtraMedia(false)}
        />
      )}
    </>
  );
};

export default SinglePostDetail;