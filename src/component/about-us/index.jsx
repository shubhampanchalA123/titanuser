import React, { useEffect } from "react";
import {
  AboutUsBannerSection,
  HowItWork,
  JoinUsSection,
  OurCoreSection,
  OurStorySection,
  TeamMeetingSection,
} from "./sub-component";

import { useDispatch, useSelector } from "react-redux";
import { fetchAboutPageData } from "../../Redux-store/Slices/AboutPageEditSlice";

const Index = () => {
  const dispatch = useDispatch();

  const { data: aboutPageData, loading, error } = useSelector(
    (state) => state.aboutPageEdit
  );


  useEffect(() => {
    dispatch(fetchAboutPageData());
  }, [dispatch]);

  return (
    <>
      {loading ? (
        <div className="banner-loading">
          <p>Loading banner...</p>
        </div>
      ) : error ? (
        <div className="banner-error">
          <p>Error loading banner: {error}</p>
        </div>
      ) : (
        <AboutUsBannerSection data={aboutPageData} />
      )}

      <OurStorySection />
      <OurCoreSection />
      <HowItWork />
      <TeamMeetingSection />
      <JoinUsSection />
    </>
  );
};

export default Index;
