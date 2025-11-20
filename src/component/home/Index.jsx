import React, { useEffect, useRef } from "react";
import {
  BannerSection,
  DiscoverSection,
  ExpertsTrustSection,
  JoinUsSection,
  RareRatingSystemSection,
  ShareIdeasSection,
  TestimonialSection,
} from "./sub-component";
import { fetchHomeEditData } from "../../Redux-store/Slices/HomePageEditSlice";
import { useDispatch, useSelector } from "react-redux";
import { fetchPosts } from "../../Redux-store/Slices/PostSlice";

const Index = () => {
  const dispatch = useDispatch();
  const { data: homeEditData, loading, error } = useSelector(
    (state) => state.homePageEdit
  );
  // Create a ref for DiscoverSection
  const discoverSectionRef = useRef(null);

  // Function to scroll to DiscoverSection
  const scrollToDiscover = () => {
    discoverSectionRef.current.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    dispatch(fetchHomeEditData());
    dispatch(fetchPosts({ page: 1, limit: 20 }));
  }, [dispatch]);

  return (
    <>
      {loading ? (
        <p>Loading banner...</p>
      ) : error ? (
        <p>Error loading banner: {error}</p>
      ) : (
        <BannerSection data={homeEditData} scrollToDiscover={scrollToDiscover} />
      )}

      <DiscoverSection ref={discoverSectionRef} />
      <RareRatingSystemSection />
      {/* <ShareIdeasSection /> */}
      <ExpertsTrustSection />
      <TestimonialSection />
      <JoinUsSection />
    </>
  );
};

export default Index;