import React, { useEffect, useState } from "react";
import { SvgDashcheckIcon } from "../assets/svg-files/SvgFiles";
import { Link } from "react-router-dom";
import SponsoredPopup from "./SponsoredPopup";
import { useDispatch, useSelector } from "react-redux";
import { setIdeaForm } from "../Redux-store/Slices/PaidPostSlice";
import { fetchActivePlans } from "../Redux-store/Slices/SubscriptionPlan";

const SubscriptionPopup = ({ handlePopup}) => {
  const [showSponsoredPopup, setSponsoredPopup] = useState(false);
  const dispatch = useDispatch();
  const ideaForm = useSelector((state) => state.paidPostData.ideaForm);
  const activePlans = useSelector((state) => state?.allActivePlan);

  useEffect(() => {
    dispatch(fetchActivePlans());
  }, []);

  const handleSponsoredPopupToggle = () => {
    setSponsoredPopup((prev) => !prev);
  };

  const handlePlanStart = (plan) => {
    dispatch(
      setIdeaForm({
        postType: plan.planType,
        postPrice: plan.price,
        postPlanId: plan.id,
      })
    );

    handleSponsoredPopupToggle(); // ✅ Always open popup
  };

  return (
    <>
      <div className="main-popup subscription-popup">
        <div className="lm-outer">
          <div className="lm-inner">
            <div className="popup-inner">
              <div className="card">
                <div className="card-body">
                  <div className="top-heading relative-heading">
                    <button className="back-arrow-btn" onClick={handlePopup}> Back</button>
                    <h3>Plans That Suit Your Vision</h3>
                    <p>Upgrade anytime. All plans include a 30-day free trial.</p>
                  </div>

                  <div className="subscriprtion-list">
                    <ul>
                      {activePlans?.plans?.map((plan) => (
                        <li key={plan.id}>
                          <div className="card">
                            <div className="card-body">
                              <div className="subcription-crdheading">
                                <span className="subsp-icon">
                                  <svg
                                    width="20"
                                    height="16"
                                    viewBox="0 0 20 16"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                  >
                                    <path
                                      d="M1.66663 10.0833L9.99996 14.25L18.3333 10.0833M9.99996 1.75L1.66663 5.91667L9.99996 10.0833L18.3333 5.91667L9.99996 1.75Z"
                                      stroke="white"
                                      strokeWidth="1.66667"
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                    />
                                  </svg>
                                </span>
                                <h4>{plan?.planTitle}</h4>
                                <p>{plan?.description}</p>
                                <h3>
                                  ₹{plan?.price}
                                  {plan?.planDuration === "PER_POST"
                                    ? "/Post"
                                    : "/Month"}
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
                                <Link
                                  onClick={() => handlePlanStart(plan)}
                                  to="#"
                                  className="btn btn-primary"
                                >
                                  Get Started
                                </Link>
                              </div>
                            </div>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="popup-overlay" onClick={handlePopup}></div>
      </div>

      {showSponsoredPopup && (
        <SponsoredPopup handlePopup={handleSponsoredPopupToggle} />
      )}
    </>
  );
};

export default SubscriptionPopup;
