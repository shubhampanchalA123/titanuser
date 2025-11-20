import React, { useEffect } from "react";
import { DetailBannerSection, DetailDescription, FeaturedStory } from "./sub-component";
import { fetchBlogDetail } from "../../Redux-store/Slices/FeaturedBlogeStorySlice";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";

const Index = () => {
  const dispatch = useDispatch();
  const { id } = useParams();

  // ✅ Extract data from store
  const { blogDetail, detailLoading, detailError } = useSelector((state) => state.featuredStories);

  useEffect(() => {
    if (id) {
      dispatch(fetchBlogDetail(id));
    }
  }, [dispatch, id]);

  return (
    <>
      {detailLoading ? (
        <p>Loading blog detail...</p>
      ) : detailError ? (
        <p>Error: {detailError}</p>
      ) : blogDetail ? (
        <>
          <DetailBannerSection detail={blogDetail} />  {/* ✅ Pass detail */}
          <DetailDescription detail={blogDetail} />     {/* ✅ Pass detail */}
        </>
      ) : (
        <p>No blog found.</p>
      )}

      <FeaturedStory />
    </>
  );
};

export default Index;
