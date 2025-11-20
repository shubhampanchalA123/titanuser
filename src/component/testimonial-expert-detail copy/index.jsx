import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import TeatimonialExpertBanner from "./sub-component/TeatimonialExpertBanner";
import TeatimonialExpertDetail from "./sub-component/TeatimonialExpertDetail";
import { fetchTestimonialDetail } from "../../Redux-store/Slices/TestiMonialSlice";
import UserTestimonial from "./sub-component/UserTestimonial";
import { useParams } from "react-router-dom";

const Index = () => {
  const dispatch = useDispatch();
  const { id } = useParams(); // ✅ Get ID from URL

  const {
    testimonialDetail,
    testimonialDetailLoading,
    testimonialDetailError,
  } = useSelector((state) => state.testimonialdata); // ✅ Fetch detail from store

  useEffect(() => {
    if (id) {
      dispatch(fetchTestimonialDetail(id));
    }
  }, [dispatch, id]);
console.log("testomonial",testimonialDetail)
  return (
    <>
      {testimonialDetailLoading ? (
        <p>Loading testimonial...</p>
      ) : testimonialDetailError ? (
        <p>Error: {testimonialDetailError}</p>
      ) : testimonialDetail ? (
        <>
          <TeatimonialExpertBanner detail={testimonialDetail} />
          <TeatimonialExpertDetail detail={testimonialDetail} />
        </>
      ) : (
        <p>No testimonial found.</p>
      )}
      <UserTestimonial />
    </>
  );
};

export default Index;
