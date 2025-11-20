import React from "react";
import { useRoutes } from "react-router-dom";
import { useEffect } from "react";
import {
  AboutUsPage,
  BlogListPage,
  BlogPage,
  ContactPage,
  DetailPage,
  ExpertPage,
  ExpertDetailPage,
  ExpertVerification,
  FaqPage,
  ForumPage,
  HomePage,
  KnowledgePage,
  KnowledgePageDetails,
  LoginPage,
  NewPasswordPage,
  NotificationPage,
  OtpPasswordPage,
  PaymentPage,
  PostPage,
  PrivacyPolicyPage,
  ProfilePage,
  ResetPasswordPage,
  ResourcePage,
  SignInPage,
  SinglePostPage,
  SubscriptionPage,
  SuccessPage,
  SuportTicketPage,
  TellUsPage,
  TermsOfServicePage,
  TestimonialExpertDetailPage,
  UserTestimonialPage,
  VerificationSuccessPage,
  ChatBot
} from "./RoutesMain";

import ScrollToTop from "./helper/ScrollToTop";
import { Footer, Header } from "./component/common";
import DashboardHeader from "./dashboard/common/header/Header";
import SideBar from "./dashboard/common/sidebar/SideBar";
import { Route, Routes } from "react-router-dom";
import { ToastContainer, Bounce } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Api from "./Apis/Api";
// Dashboard Layout
const DashboardLayout = () => (
  <div className="dashboard-container">
    <div className="grid-container">
      <DashboardHeader />
      <SideBar />
      <main className="main-dashboard">
        <ScrollToTop />
        <Routes>
          <Route index element={<PostPage />} />
          <Route path="profile" element={<ProfilePage />} />
          <Route path="profile/:userId" element={<ProfilePage />} />
          <Route index element={<HomePage />} />
          <Route path="about-us" element={<AboutUsPage />} />
          <Route path="blog" element={<BlogPage />} />
          <Route path="blog-list" element={<BlogListPage />} />
          <Route path="user-testimonial" element={<UserTestimonialPage />} />
          <Route path="forum" element={<ForumPage />} />
          <Route path="expert" element={<ExpertPage />} />
          <Route path="detail" element={<DetailPage />} />
          <Route path="detail/:id" element={<DetailPage />} />
          <Route path="subscription" element={<SubscriptionPage />} />
          <Route path="payment" element={<PaymentPage />} />
          <Route path="notification" element={<NotificationPage />} />
          <Route path="post-detail" element={<SinglePostPage />} />
          <Route path="post-detail/:postId" element={<SinglePostPage />} /> 
        </Routes>
      </main>
    </div>
  </div>
);

// Main Site Layout
const MainLayout = () => (
  <>
    <Header />
    <ScrollToTop />
    <main className="main">
      <Routes>
        <Route index element={<HomePage />} />
        <Route path="about-us" element={<AboutUsPage />} />
        <Route path="blog" element={<BlogPage />} />
        <Route path="blog-list" element={<BlogListPage />} />
        <Route path="user-testimonial" element={<UserTestimonialPage />} />
        <Route path="detail/:id" element={<TestimonialExpertDetailPage />} />
        <Route path="forum" element={<ForumPage />} />
        <Route path="expert" element={<ExpertPage />} />
        <Route path="expert-detail/:id" element={<ExpertDetailPage />} />
        <Route path="blog-detail/:id" element={<DetailPage />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="knowledge" element={<KnowledgePage />} />
        <Route path="KnowledgePageDetails/:articleId" element={<KnowledgePageDetails />} />
        <Route path="faq" element={<FaqPage />} />
        <Route path="support-ticket" element={<SuportTicketPage />} />
        <Route path="privacy-policy" element={<PrivacyPolicyPage />} />
        <Route path="terms-of-service" element={<TermsOfServicePage />} />
        <Route path="resources" element={<ResourcePage />} />
      </Routes>
    </main>
    <Footer />
  </>
);

const App = () => {
  const routes = useRoutes([
    { path: "/sign-up", element: <SignInPage /> },
    { path: "/login", element: <LoginPage /> },
    { path: "/tell-us", element: <TellUsPage /> },
    { path: "/expert-verification", element: <ExpertVerification /> },
    { path: "/reset-password", element: <ResetPasswordPage /> },
    { path: "/otp-password", element: <OtpPasswordPage /> },
    { path: "/new-password", element: <NewPasswordPage /> },
    { path: "/success", element: <SuccessPage /> },
    { path: "/verification-success", element: <VerificationSuccessPage /> },
    {
      path: "/home/*",
      element: <DashboardLayout />,
    },
    {
      path: "/*",
      element: <MainLayout />,
    },
  ]);



  // ✅ Site view tracking logic
useEffect(() => {
  let visitorId = localStorage.getItem("visitor_id");
  let visitCount = parseInt(localStorage.getItem("visitor_visit_count") || "0");

  if (!visitorId) {
    visitorId = crypto.randomUUID(); // or use uuid
    localStorage.setItem("visitor_id", visitorId);
    visitCount = 0;
  }

  if (visitCount < 3) {
    visitCount += 1;
    localStorage.setItem("visitor_visit_count", visitCount.toString());

    // ✅ Axios call through Api helper
    Api.get("site-view/")
      .then((data) => {
        console.log("Site view counted:", data);
      })
      .catch((err) => {
        console.error("Error counting site view:", err);
      });
  } else {
    console.log("User has already visited more than 3 times.");
  }
}, []);



  return <>
    {routes}
    <ToastContainer
      position="bottom-right"
      autoClose={5000}
      hideProgressBar={false}
      newestOnTop={false}
      closeOnClick={false}
      rtl={false}
      pauseOnFocusLoss
      draggable
      pauseOnHover
      theme="dark"
      transition={Bounce}
    />

    {/* <ChatBot/> */}
  </>;


};

export default App;
