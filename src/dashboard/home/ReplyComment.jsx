import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  addComment,
  clearCommentStatus,
  getPostComments,
  reactToComment,
} from "../../Redux-store/Slices/CommentsSlice";
import { ExpertImage1 } from "../../assets/images";
import { SvgSendIcon } from "../../assets/svg-files/SvgFiles";
import {
  SvgDashContributorsIcon,
  SvgDashExpertIcon,
  SvgDashInnovatorIcon,
  SvgDashPremiumIcon,
} from "../../assets/svg-files/SvgFiles";

const badgeMapping = {
  CONTRIBUTORS: <SvgDashContributorsIcon />,
  EXPERT: <SvgDashExpertIcon />,
  INNOVATOR: <SvgDashInnovatorIcon />,
  PREMIUM: <SvgDashPremiumIcon />,
};

const ReplyComment = ({ postId }) => {
  const dispatch = useDispatch();
const { loading, error, comments, reactionLoading } = useSelector((state) => state.comments);

  const [commentText, setCommentText] = useState("");
  const [activeReplyId, setActiveReplyId] = useState(null);
  const [replyText, setReplyText] = useState("");
  const [expandedReplies, setExpandedReplies] = useState({});

  useEffect(() => {
    if (postId) {
      dispatch(getPostComments(postId));
    }
  }, [dispatch, postId]);

  const handleCommentSubmit = () => {
    if (!commentText.trim()) return;
    dispatch(addComment({ postId, commentData: { comment: commentText } }))
      .then((response) => {
        if (response.meta.requestStatus === "fulfilled") {
          setCommentText("");
          dispatch(clearCommentStatus());
          dispatch(getPostComments(postId));
        }
      });
  };

  const handleReplySubmit = (parentId) => {
    if (!replyText.trim()) return;
    dispatch(addComment({
      postId,
      commentData: { comment: replyText, parentId }
    }))
      .then((response) => {
        if (response.meta.requestStatus === "fulfilled") {
          setReplyText("");
          setActiveReplyId(null);
          dispatch(clearCommentStatus());
          dispatch(getPostComments(postId));
          setExpandedReplies(prev => ({ ...prev, [parentId]: true }));
        }
      });
  };

  const toggleReplies = (commentId) => {
    setExpandedReplies(prev => ({
      ...prev,
      [commentId]: !prev[commentId]
    }));
  };

  const toggleReplyInput = (commentId) => {
    setActiveReplyId(prev => prev === commentId ? null : commentId);
  };

  const renderComment = (comment, parentComment = null) => {
    const hasReplies = comment.replies && comment.replies.length > 0;
    const isReply = parentComment !== null;
    const showReplies = expandedReplies[comment.id];

    return (
      <div className="replycomment-lstmain-parent">
        <div key={comment.id} className={`replycomment-lstmain ${isReply ? 'is-reply' : ''}`}  >
          {/* User Info */}
          <div className="post-user">
            <span
              style={{
                backgroundImage: `url(${comment.user?.profileImage || ExpertImage1})`,
              }}
            />
            <div className="posttp-title">
              <div className="post-name">
                <p className="post-username">
                  {`${comment.user?.firstName || ""} ${comment.user?.lastName || ""}`}
                </p>
                {comment.user.userTage !== "NOTAG" &&
                  badgeMapping[comment.user.userTage] && (
                    <span className="badge">
                      {badgeMapping[comment.user.userTage]}
                    </span>
                  )}
              </div>
              <div className="post-weekslist">
                <p>{new Date(comment.createdAt).toLocaleDateString()}</p>
              </div>
            </div>
          </div>

          {/* Comment Content */}
          <div className="replycomment-descp">
            <p>{comment.comment}</p>
            {isReply && (
              <small className="replying-to">
                Replying to @{parentComment.user?.firstName} {parentComment.user?.lastName}
              </small>
            )}
          </div>

          {/* Comment Actions */}
          <div className="replycommnt-like">

          
<div className="commentlike-unlike">
  <span 
    onClick={() => dispatch(reactToComment({ 
      commentId: comment.id, 
      reaction: comment.userReaction === "LIKE" ? "NEUTRAL" : "LIKE" 
    }))}
    style={{ cursor: "pointer" }}
  >
    <em>
      <svg width="20" height="21" viewBox="0 0 20 21" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g clipPath="url(#clip0_1503_1092)">
          <path
            d="M0.59921 9.19336C0.272452 9.19336 0.00756836 9.45828 0.00756836 9.785V18.4748C0.00756836 18.8015 0.272491 19.0664 0.59921 19.0664H4.16379V9.19336H0.59921Z"
            fill={comment.userReaction === "LIKE" ? "#D7B434" : "#D7B434"} // ✅ Like active होने पर Yellow
          />
          <path
            d="M19.9925 12.4605C19.9925 11.7094 19.5889 11.0508 18.9873 10.6901C19.2178 10.3572 19.353 9.95346 19.353 9.51881C19.353 8.38158 18.4277 7.45635 17.2905 7.45635H12.9367C13.0701 6.85166 13.2526 5.94427 13.3797 4.99439C13.7104 2.52247 13.4844 1.15157 12.6685 0.68012C12.1598 0.386253 11.6114 0.326643 11.1242 0.512112C10.7478 0.655472 10.2395 1.00793 9.94987 1.87297L8.80557 4.86911C8.22546 6.30181 6.44893 7.80592 5.34717 8.6376V19.3282C7.38913 20.0436 9.51991 20.4063 11.6937 20.4063H16.4377C17.575 20.4063 18.5002 19.4811 18.5002 18.3438C18.5002 17.9456 18.3867 17.5733 18.1904 17.2577C18.878 16.9229 19.3529 16.2169 19.3529 15.4021C19.3529 14.9675 19.2177 14.5637 18.9872 14.2309C19.5889 13.8701 19.9925 13.2115 19.9925 12.4605Z"
            fill={comment.userReaction === "LIKE" ? "#D7B434" : "#D7B434"} // ✅ Like active होने पर Yellow
          />
        </g>
      </svg>
    </em>
    {comment.likeCount}
  </span>
</div>

<div className="commentlike-unlike">
  <span 
    onClick={() => dispatch(reactToComment({ 
      commentId: comment.id, 
      reaction: comment.userReaction === "DISLIKE" ? "NEUTRAL" : "DISLIKE" 
    }))}
    style={{ cursor: "pointer" }}
  >
    <em>
      <svg width="20" height="21" viewBox="0 0 20 21" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M0.00762749 8.35207C0.00762749 9.10312 0.411182 9.76172 1.01282 10.1224C0.782314 10.4553 0.64712 10.8591 0.64712 11.2937C0.64712 12.4309 1.57235 13.3562 2.70958 13.3562H7.06341C6.92997 13.9609 6.74747 14.8682 6.6204 15.8181C6.2897 18.29 6.51571 19.6609 7.33161 20.1324C7.84028 20.4262 8.38872 20.4859 8.87591 20.3004C9.25228 20.157 9.76056 19.8046 10.0502 18.9395L11.1945 15.9434C11.9534 14.0691 14.7602 12.0724 15.4246 11.6193H19.4008C19.7275 11.6193 19.9924 11.3543 19.9924 11.0276L19.9924 2.33785C19.9924 2.01109 19.7275 1.74621 19.4008 1.74621H15.3569C13.1027 0.857183 10.7313 0.406246 8.30634 0.406246L3.56236 0.406246C2.42513 0.406246 1.49989 1.33148 1.49989 2.46871C1.49989 2.86695 1.61337 3.23921 1.80966 3.5548C1.12212 3.88964 0.647198 4.59566 0.647198 5.41039C0.647198 5.84507 0.782393 6.24882 1.0129 6.58168C0.41118 6.94238 0.00762749 7.60101 0.00762749 8.35207Z"
          fill={comment.userReaction === "DISLIKE" ? "#D7B434" : "#98989A"} // ✅ Dislike active होने पर Yellow
        />
      </svg>
    </em>
    {comment.dislikeCount}
  </span>
</div>

            <div
              className="replay-icon"
              onClick={() => toggleReplyInput(comment.id)}
              style={{ cursor: "pointer" }}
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
              <p>Reply</p>
            </div>

            {hasReplies && (
              <div
                className="replay-icon"
                onClick={() => toggleReplies(comment.id)}
                style={{ cursor: "pointer" }}
              >
                <span>
                  <svg width="20" height="14" viewBox="0 0 20 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M10 13.5C10 13.5 15 10.8333 15 7.5C15 4.16667 10 0.5 10 0.5M10 13.5C10 13.5 5 10.8333 5 7.5C5 4.16667 10 0.5 10 0.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <p>{showReplies ? 'Hide' : ''} {comment.replyCount} Replies</p>
              </div>
            )}
          </div>

          {/* Reply Input */}
          {activeReplyId === comment.id && (
            <div className="replycomment-search" style={{ marginTop: "10px" }}>
              <input
                type="text"
                placeholder="Write a reply..."
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
              />
              <button
                className="btn btn-primary"
                onClick={() => handleReplySubmit(comment.id)}
              >
                <SvgSendIcon />
              </button>
            </div>
          )}

          {/* Replies Section - Only shown if expanded */}
          {showReplies && hasReplies && (
            <div className="replies-container">
              {comment.replies.map(reply => renderComment(reply, comment))}
            </div>
          )}
        </div>
      </div>
    );
  };

  return (

    <div className="replycomment-main">
      {/* Main Comment Input */}
      <div className="replycomment-search">
        <input
          type="text"
          value={commentText}
          onChange={(e) => setCommentText(e.target.value)}
          placeholder="Write a comment..."
          disabled={loading}
        />
        <button
          className="btn btn-primary"
          onClick={handleCommentSubmit}
          disabled={loading}
        >
          <SvgSendIcon />
        </button>
        {error && <p className="error">{error}</p>}
      </div>

      {/* Comments List */}
      <div className="replycomment-list">
        {comments && comments.length > 0 ? (
          <div className="comments-column">
            {comments.map(comment => renderComment(comment))}
          </div>
        ) : (
          <p>No comments yet.</p>
        )}
      </div>
    </div>
  );
};

export default ReplyComment;