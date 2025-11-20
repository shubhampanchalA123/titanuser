import { combineReducers } from "@reduxjs/toolkit";
import profileReducer from "../Redux-store/Slices/UserProfile";
import AllDomans from "../Redux-store/Slices/AllDomainsSlice";
import featuredBlogStoryReducer from "../Redux-store/Slices/FeaturedBlogeStorySlice";
import followerListReducer from "../Redux-store/Slices//FollowerListSlice";
import memberListReducer from "../Redux-store/Slices/MemberListSlice";
import allMemberListReducer from "../Redux-store/Slices/AllMemberListSlice";
import NotificationListReducer from "../Redux-store/Slices/NotificationSlice";
import HomePageEditReducer from "../Redux-store/Slices/HomePageEditSlice";
import AboutPageEditReducer from "../Redux-store/Slices/AboutPageEditSlice";
import TestiMonialReducer from "../Redux-store/Slices/TestiMonialSlice"
import ExpertHighlightReducer from "../Redux-store/Slices/ExpertHighlightSlice";
import PostSliceReducer from "../Redux-store/Slices/PostSlice";
import PostCreationReducer from "../Redux-store/Slices/postCreationSlice";
import MyFeedPostReducer from "../Redux-store/Slices/MyFeedPostSlice"
import RareIdeasSliceReducer from "../Redux-store/Slices/RareIdeasSlice"
import TreadingPostSliceReducer from "../Redux-store/Slices/TreadingPostSlice"
import ProfileAllPostReducer from "./Slices/ProfileAllPostSlice"
import ActiveTabReducer from "./Slices/ActiveTabSlice"
import SearchReducer from "./Slices/SearchSlice"
import ChatDataReducer from "./Slices/ChatSlice"
import PostRatingSliceReducer from "./Slices/PostRatingSlice"
import paidPostDataReducer from "./Slices/PaidPostSlice"
import SubscriptionPlanReducer from "./Slices/SubscriptionPlan"
import CommentsSliceReducer from "./Slices/CommentsSlice";
import ExpertFeedSliceReducer from "./Slices/ExpertFeedSlice"
import AlternativefeedSliceReducer from "./Slices/AlternativefeedSlice"
const rootReducer = combineReducers({
  profile: profileReducer,
  domains: AllDomans,
  featuredStories: featuredBlogStoryReducer,
  followerList: followerListReducer,
  memberList: memberListReducer,
  allMemberList: allMemberListReducer,
  notificationList: NotificationListReducer,
  homePageEdit: HomePageEditReducer,
  aboutPageEdit: AboutPageEditReducer,
  testimonialdata: TestiMonialReducer,
  expertHighlight: ExpertHighlightReducer,
  postData: PostSliceReducer,
  postRating: PostRatingSliceReducer,
  postCreation: PostCreationReducer,
  MyFeedPosts: MyFeedPostReducer,
  rareIdeasPosts: RareIdeasSliceReducer,
  trendingPosts: TreadingPostSliceReducer,
  profileALlPost: ProfileAllPostReducer,
  activetab: ActiveTabReducer,
  homeSearch: SearchReducer,
  chatData: ChatDataReducer,
  paidPostData: paidPostDataReducer,
  allActivePlan: SubscriptionPlanReducer,
  comments: CommentsSliceReducer,
  ExpertFeedPost:ExpertFeedSliceReducer,
  AlternativeFeed:AlternativefeedSliceReducer
});

export default rootReducer;