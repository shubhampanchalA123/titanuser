import React, { useEffect, useState } from "react";
import { SvgDashcheckIcon } from "../../../assets/svg-files/SvgFiles";
import { useDispatch, useSelector } from "react-redux";
import { fetchActivePlans } from "../../../Redux-store/Slices/SubscriptionPlan";
import Api from "../../../Apis/Api";
import { toast } from "react-toastify";
const SubcriptionPlan = () => {
  const dispatch = useDispatch();
  const activePlans = useSelector((state) => state?.allActivePlan);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    dispatch(fetchActivePlans());
  }, [dispatch]);

  // ✅ Razorpay Script Loader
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

  // 👇 API Call Function with Razorpay Payment
const handleSubscribe = async (planId) => {
  setIsLoading(true);
  try {
    const res = await Api.postWithtoken(`post-plan/premium/subscribe/${planId}`);
    console.log("Subscription API Response:", res);

    // ✅ Agar API ke response me status false hai
    if (!res?.status) {
      toast.error(res?.message || "Subscription failed ❌");
      setIsLoading(false);
      return;
    }

    // ✅ Agar order create hua hai
    if (res?.data?.order) {
      const order = res.data.order;
      const razorpayKey = res.data.key;

      const isLoaded = await loadRazorpay();
      if (!isLoaded) {
        toast.error("Razorpay SDK failed to load.");
        setIsLoading(false);
        return;
      }

      const options = {
        key: razorpayKey,
        amount: order.amount,
        currency: order.currency,
        name: "Premium Plan Subscription",
        description: order.notes?.description || "Subscription Payment",
        order_id: order.id,
        handler: async function (response) {
          try {
            const confirmRes = await Api.postWithtoken("post-plan/premium/confirm", {
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
            });

            if (confirmRes?.status) {
              toast.success("Subscription Activated ✅");
              setTimeout(() => window.location.reload(), 1500);
            } else {
              toast.error(confirmRes?.message || "Payment confirmation failed ❌");
            }
          } catch (err) {
            console.error("Confirm API Error:", err);
            toast.error("Something went wrong during payment confirmation.");
          }
        },
        prefill: { name: "Test User", email: "test@example.com", contact: "9999999999" },
        theme: { color: "#3399cc" },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    }
  } catch (error) {
    console.error("Error subscribing plan:", error);

    // ✅ yaha handle karna hoga
    if (error.response?.data?.message) {
      toast.error(error.response.data.message);
    } else {
      toast.error("Network error! Please try again ❌");
    }
  } finally {
    setIsLoading(false);
  }
};


  return (
    <div className="subscription-section">
      <div className="top-heading">
        <h3>Plans That Suit Your Vision</h3>
        <p>Upgrade anytime. All plans include a 30-day free trial.</p>
      </div>

      <div className="subscriprtion-list">
        <ul>
          {activePlans?.plans
            ?.filter((plan) => plan.planType === "PREMIUM") // 👈 sirf premium plans
            .map((plan) => (
              <li key={plan.id}>
                <div className="card">
                  <div className="card-body">
                    <div className="subcription-crdheading">
                      <h4>{plan.planTitle}</h4>
                      <p>{plan.description}</p>
                      <h3>
                        ₹{plan.price}
                        {plan.planDuration === "PER_POST" ? "/Post" : "/Month"}
                      </h3>
                    </div>

                    <div className="subscription-benifitlist">
                      {plan.planFeatures?.map((feature, index) => (
                        <p key={index}>
                          <span>
                            <SvgDashcheckIcon />
                          </span>
                          {feature}
                        </p>
                      ))}
                    </div>

                    <div className="subscriptoncrd-btn">
                      <button
                        className="btn btn-primary"
                        onClick={() => handleSubscribe(plan.id)}
                        disabled={isLoading}
                      >
                        {isLoading ? "Processing..." : "Get Started"}
                      </button>
                    </div>
                  </div>
                </div>
              </li>
            ))}
        </ul>
      </div>
    </div>
  );
};

export default SubcriptionPlan;
