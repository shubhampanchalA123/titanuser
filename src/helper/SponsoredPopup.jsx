import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import Select from "react-select";
import PaymentPopup from "./PaymentPopup";
import { sponsoredFormSchema } from "../component/Utils/validation";
import { setTargetingForm } from "../Redux-store/Slices/PaidPostSlice";
import Api from "../Apis/Api";

const SponsoredPopup = ({ handlePopup }) => {
  const dispatch = useDispatch();
  const postType = useSelector(state => state.paidPostData.ideaForm.postType);
  const basePrice = useSelector(state => state.paidPostData.ideaForm.postPrice);

  console.log("postType", postType)

  const AGE_GROUP_OPTIONS = [
    { value: "UNDER_18", label: "Under 18" },
    { value: "AGE_18_24", label: "18 - 24" },
    { value: "AGE_25_34", label: "25 - 34" },
    { value: "AGE_35_44", label: "35 - 44" },
    { value: "AGE_45_PLUS", label: "45+" },
  ];

  const AUDIENCE_OPTIONS = [
    { value: "CONTRIBUTORS", label: "CONTRIBUTORS" },
    { value: "INNOVATOR", label: "INNOVATOR" },
  ];

  const DURATION_OPTIONS = [
    { value: "3", label: "3 days" },
    { value: "7", label: "7 days" },
    { value: "15", label: "15 days" },
  ];

  const [formData, setFormData] = useState({
    targetAgeGroup: "",
    targetLocations: "", // ab string
    postDurationDays: "",
    targetAudience: [],
    isExpertOnly: false,
  });

  const [price, setPrice] = useState(0);
  const [errors, setErrors] = useState({});
  const [showPaymentPopup, setPaymentPopup] = useState(false);
  const [audienceOptions, setAudienceOptions] = useState([]); // for dropdown

  // ✅ Calculate final price based on basePrice + audience
  useEffect(() => {
    if (postType === "PREMIUM") {
      setPrice(basePrice); // 👈 Only base price
    } else {
      const extra = formData.targetAudience.length * 10;
      setPrice(basePrice + extra); // 👈 Add audience cost only for SPONSOR
    }
  }, [formData.targetAudience, basePrice, postType]);

  useEffect(() => {
    Api.getWithtoken("post/all-target-users")
      .then((res) => {
        if (res.status && res.data) {
          const options = res.data.map(user => ({
            label: `${user.firstName} ${user.lastName} (${user.userTage})`,
            value: user.id,
          }));
          setAudienceOptions(options);
        }
      })
      .catch((err) => console.error("Audience fetch error:", err));
  }, []);

  // ✅ Update formData field
  const updateField = (key, value) => {
    setFormData(prev => ({ ...prev, [key]: value }));
    setErrors(prev => ({ ...prev, [key]: "" }));
  };

  const validateForm = () => {
    const result = sponsoredFormSchema.safeParse(formData);
    if (!result.success) {
      const errorMap = {};
      const fieldErrors = result.error.flatten().fieldErrors;
      for (const key in fieldErrors) {
        errorMap[key] = fieldErrors[key][0]; // Take first error
      }
      setErrors(errorMap);
      return false;
    }
    return true;
  };

  const handleContinue = () => {
    if (!validateForm()) return;

    const finalFormData = {
      ...formData,
      price,
      isExpertOnly: postType === "SPONSOR" ? false : formData.isExpertOnly,
    };

    dispatch(setTargetingForm(finalFormData));
    setPaymentPopup(true);
  };

  return (
    <>
      <div className="main-popup sponsored-popup">
        <div className="lm-outer">
          <div className="lm-inner">
            <div className="popup-inner">
              <div className="card">
                <div className="card-body">
                  <div className="top-heading relative-heading">
                    <button className="back-arrow-btn" onClick={handlePopup}>Back</button>
                    <h3>Sponsored post form</h3>
                  </div>

                  <div className="sponsored-main">
                    <div className="subscription-toggel">
                      <div className="shareideas-heading">
                        <h4>Target Audience</h4>
                      </div>
                      {postType !== "SPONSOR" && (
                        <div className="expert-toggel">
                          <div className="svcrd-togl me-2">
                            <div className="tgl-sld">
                              <span>Experts Only</span>
                              <label>
                                <input
                                  type="checkbox"
                                  checked={formData.isExpertOnly}
                                  onChange={(e) => updateField("isExpertOnly", e.target.checked)}
                                />
                                <span>
                                  <i></i>
                                </span>
                              </label>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="form-flex">
                      <div className="form-inner-flex-50">
                        <label className="form-label">Age Group</label>
                        <Select
                          options={AGE_GROUP_OPTIONS}
                          value={AGE_GROUP_OPTIONS.find(opt => opt.value === formData.targetAgeGroup)}
                          onChange={(option) => updateField("targetAgeGroup", option?.value || "")}
                        />
                        {errors.targetAgeGroup && <p className="error-message">{errors.targetAgeGroup}</p>}
                      </div>

                      <div className="form-inner-flex-50">
                        <label className="form-label">Post Location Filters</label>
                        <input
                          type="text"
                          className="form-control"
                          placeholder="Enter locations"
                          value={formData.targetLocations}
                          onChange={(e) => updateField("targetLocations", e.target.value)}
                        />
                        {errors.targetLocations && <p className="error-message">{errors.targetLocations}</p>}
                      </div>

                      <div className="form-inner-flex-50">
                        <label className="form-label">Post Duration</label>
                        <Select
                          options={DURATION_OPTIONS}
                          value={DURATION_OPTIONS.find(opt => opt.value === formData.postDurationDays)}
                          onChange={(option) => updateField("postDurationDays", option?.value || "")}
                        />
                        {errors.postDurationDays && <p className="error-message">{errors.postDurationDays}</p>}
                      </div>

                      <div className="form-inner-flex-50">
                        <label className="form-label">Audience Selection</label>
                        <Select
                          options={audienceOptions}
                          isMulti
                          value={audienceOptions.filter(opt => formData.targetAudience.includes(opt.value))}
                          onChange={(selected) =>
                            updateField("targetAudience", selected ? selected.map(s => s.value) : [])
                          }
                        />
                        {errors.targetAudience && <p className="error-message">{errors.targetAudience}</p>}
                      </div>

                      <div className="form-inner-flex-100">
                        <label className="form-label">Price</label>
                        <input type="text" value={`${price}`} readOnly />
                      </div>
                    </div>

                    <div className="sponsored-btn">
                      <Link to="#" className="btn btn-primary" onClick={handleContinue}>
                        Continue to payment
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="popup-overlay" onClick={handlePopup}></div>
      </div>

      {showPaymentPopup && (
        <PaymentPopup handlePopup={() => setPaymentPopup(false)} />
      )}
    </>
  );
};

export default SponsoredPopup;
