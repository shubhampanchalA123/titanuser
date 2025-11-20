import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";

// Sub components
import ExpertBanner from "./sub-component/ExpertBanner";
import Expertdetail from "./sub-component/Expertdetail;";
import ExpertList from "./sub-component/ExpertList";
// Redux slice
import { fetchExpertDetail } from "../../Redux-store/Slices/ExpertHighlightSlice"; // ✅ Correct import

const Index = () => {
  const dispatch = useDispatch();
  const { id } = useParams(); // ✅ Get expertPageId from URL

  // ✅ Pull detail data from expertHighlight slice
  const {
    expertDetail,
    expertDetailLoading,
    expertDetailError,
  } = useSelector((state) => state.expertHighlight);

  useEffect(() => {
    if (id) {
      dispatch(fetchExpertDetail(id));
    }
  }, [dispatch, id]);

  return (
    <>
      {expertDetailLoading ? (
        <p>Loading expert detail...</p>
      ) : expertDetailError ? (
        <p>Error: {expertDetailError}</p>
      ) : expertDetail ? (
        <>
          <ExpertBanner detail={expertDetail} />
          <Expertdetail detail={expertDetail} />
        </>
      ) : (
        <p>No expert found.</p>
      )}
      <ExpertList />
    </>
  );
};

export default Index;
