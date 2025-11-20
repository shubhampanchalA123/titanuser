// 📁 PaymentPopup.js
import React, { useState } from "react";
import PaymentSuccessPopup from "./PaymentSuccessPopup";
import { useDispatch, useSelector } from "react-redux";
import { createPost } from "../Redux-store/Slices/postCreationSlice";
import Api from "../Apis/Api";

const PaymentPopup = ({ handlePopup }) => {
  const [showPaymentSuccessPopup, setShowPaymentSuccessPopup] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const dispatch = useDispatch();
  const price = useSelector((state) => state.paidPostData.targetingForm.price || 0);
  const ideaForm = useSelector((state) => state.paidPostData.ideaForm);
  const targetingForm = useSelector((state) => state.paidPostData.targetingForm);

  console.log("Payment Popup - ideaForm:", ideaForm);

  // ✅ Razorpay Script loader
  const loadRazorpay = () => {
    return new Promise((resolve) => {
      if (window.Razorpay) {
        resolve(true);
        return;
      }
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  // ✅ Main Payment Handler
  const handlePaymentProcess = async () => {
    setIsSubmitting(true);

    let res;

    try {
      // 🔹 Agar postId exist karta hai -> upgrade API call
      if (ideaForm?.postId) {
        const body = {
          // domainId, title, description exclude kiya aapke kehne pe
          targetAgeGroup: targetingForm.targetAgeGroup,
          targetLocations: targetingForm.targetLocations || [],
          postDurationDays: targetingForm.postDurationDays,
          targetAudience: targetingForm.targetAudience || [],
          isExpertOnly: targetingForm.isExpertOnly,
          postPlanId: ideaForm.postPlanId,
          postPrice: ideaForm.postPrice,
        };

        res = await Api.postWithtoken(
          `post/upgrade-sponsor-post/${ideaForm.postId}`,
          body
        );
        console.log("Upgrade Post Response:", res);
      } else {
        // 🔹 Agar postId nahi hai -> normal createPost API
        const apiFormData = new FormData();
        apiFormData.append("domainId", ideaForm.domainId);
        apiFormData.append("postTitle", ideaForm.postTitle);
        apiFormData.append("description", ideaForm.description);
        if (ideaForm.postPlanId) {
          apiFormData.append("postPlanId", ideaForm.postPlanId);
        }
        ideaForm.postMedia.forEach((file) => {
          apiFormData.append("postMedia", file);
        });
        apiFormData.append("targetAgeGroup", targetingForm.targetAgeGroup);
        apiFormData.append(
          "targetLocations",
          JSON.stringify(targetingForm.targetLocations || [])
        );
        apiFormData.append("postDurationDays", targetingForm.postDurationDays.toString());
        apiFormData.append(
          "targetAudience",
          JSON.stringify(targetingForm.targetAudience || [])
        );
        apiFormData.append("isExpertOnly", targetingForm.isExpertOnly.toString());

        res = await dispatch(createPost(apiFormData)).unwrap();
        console.log("CreatePost Response:", res);
      }

      // ✅ If post free hai (no payment needed)
      if (res?.status && !res?.data?.order) {
        setShowPaymentSuccessPopup(true);
        setTimeout(() => window.location.reload(), 2000);
        return;
      }

      // ✅ If post needs payment
      if (res?.status && res?.data?.order) {
        const order = res.data.order;
        const razorpayKey = res.data.key;

        const isLoaded = await loadRazorpay();
        if (!isLoaded) {
          alert("Razorpay SDK failed to load. Please check your internet.");
          setIsSubmitting(false);
          return;
        }

        // 3. Setup Razorpay Checkout
        const options = {
          key: razorpayKey,
          amount: order.amount,
          currency: order.currency,
          name: "Sponsored Post",
          description: order.notes?.description || "Post Payment",
          order_id: order.id,
          // ✅ Razorpay handler ke andar confirm API call update kiya
          handler: async function (response) {
            console.log("Payment Response:", response);
            try {
              const confirmEndpoint = ideaForm?.postId
                ? "post/confirm-sponsor"
                : "post/confirm";

              const confirmRes = await Api.postWithtoken(confirmEndpoint, {
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
              });
              console.log("Confirm API Response:", confirmRes);

              if (confirmRes?.status) {
                setShowPaymentSuccessPopup(true);
                setTimeout(() => window.location.reload(), 3000);
              } else {
                alert("Payment confirmation failed: " + confirmRes?.message);
                setIsSubmitting(false);
              }
            } catch (err) {
              console.error("Confirm API Error:", err);
              alert("Something went wrong while confirming payment.");
              setIsSubmitting(false);
            }
          },

          prefill: {
            name: "Test User",
            email: "test@example.com",
            contact: "9999999999",
          },
          theme: { color: "#3399cc" },
        };

        const rzp = new window.Razorpay(options);
        rzp.open();
      } else {
        alert("Post creation/upgrade failed. Please try again.");
        setIsSubmitting(false);
      }
    } catch (err) {
      console.error("Create/Upgrade Post Error:", err);
      alert("Something went wrong while creating/upgrading post.");
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <div className="main-popup payment-popup">
        <div className="lm-outer">
          <div className="lm-inner">
            <div className="popup-inner">
              <div className="card">
                <div className="card-body">
                  <h4>Total Amount: {price} ₹</h4>
                  <div className="payment-btn">
                    <button
                      className="btn btn-primary"
                      onClick={handlePaymentProcess}
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? "Processing..." : "Pay"}
                    </button>
                    <button
                      className="btn btn-secondary ms-2"
                      onClick={handlePopup}
                      disabled={isSubmitting}
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="popup-overlay" onClick={handlePopup}></div>
      </div>

      {showPaymentSuccessPopup && (
        <PaymentSuccessPopup handlePopup={() => setShowPaymentSuccessPopup(false)} />
      )}
    </>
  );
};

export default PaymentPopup;
