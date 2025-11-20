import React, { useState } from "react";
import { z } from "zod";
import { toast } from "react-toastify";
import Select from "react-select";
import MediaUploader from "./MediaUploader";
import IdeaSharePopup from "./IdeaSharePopup";
import Api from "../Apis/Api";
import { formSchema } from "../component/Utils/validation";
import { fetchProfile } from "../Redux-store/Slices/UserProfile"
import { useSelector, useDispatch } from "react-redux";
const PersonalInformationPopup = ({ handlePopup, handleAfterSubmit }) => {
  const userId = localStorage.getItem("UserId");
  const Domain = [
    { value: "Aadhaar Card", label: "Aadhaar Card" },
    { value: "Pan Card", label: "Pan Card" },
  ];

  const [formData, setFormData] = useState({
    type: "Aadhaar Card",
    file: null,
  });

  const dispatch = useDispatch();
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false); // ✅ Loading state added
  //  const [showIdeaSharePopup, setShowIdeaSharePopup] = useState(false);

  // Handle document type change
  const handleDocumentChange = (selectedOption) => {
    setFormData((prev) => ({ ...prev, type: selectedOption?.value || "Aadhaar Card" }));
    setErrors((prev) => ({ ...prev, type: "" }));
  };

  // Handle file change from MediaUploader
  const handleFileChange = (files) => {
    if (files && Array.isArray(files) && files.length > 0 && files[0] instanceof File) {
      setFormData((prev) => ({ ...prev, file: files[0] }));
      setErrors((prev) => ({ ...prev, file: "" }));
    } else {
      setFormData((prev) => ({ ...prev, file: null }));
      setErrors((prev) => ({ ...prev, file: "Invalid file selected" }));
    }
  };

  // Handle form submission with API call
  const handleSubmit = async () => {
    setIsLoading(true); // ✅ Start loading
    try {
      const validation = formSchema.safeParse(formData);
      if (!validation.success) {
        const errorMessages = validation.error.flatten().fieldErrors;
        setErrors(errorMessages);
        setIsLoading(false); // ✅ Stop loading on validation failure
        return;
      }

      const apiFormData = new FormData();
      apiFormData.append("type", formData.type);
      if (formData.file instanceof File) {
        apiFormData.append("file", formData.file);
      }

      const response = await Api.putWithtoken("auth/update-documents", apiFormData);

      if (response.status) {
        console.log("Document uploaded successfully:", userId);
        dispatch(fetchProfile(userId))
        toast.success("Verification is under review");
        if (typeof handleAfterSubmit === "function") {
          handleAfterSubmit(); // ✅ Open IdeaShare popup
        } else {
          handlePopup(); // fallback close
        }
      } else {
        toast.error(response.message || "Failed to upload document. Please try again.");
      }
    } catch (error) {
      console.error("API Error:", error);
      toast.error(
        error.response?.data?.message || error.message || "An error occurred. Please try again."
      );
    } finally {
      setIsLoading(false); // ✅ Stop loading in all cases
    }
  };

  return (
    <>
      <div className="main-popup personinfo-popup">
        <div className="lm-outer">
          <div className="lm-inner">
            <div className="popup-inner">
              <div className="card">
                <div className="card-body">
                  <span onClick={handlePopup} className="close-icon">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      fill="currentColor"
                      className="bi bi-x-lg"
                      viewBox="0 0 16 16"
                    >
                      <path d="M2.146 2.854a.5.5 0 1 1 .708-.708L8 7.293l5.146-5.147a.5.5 0 0 1 .708.708L8.707 8l5.147 5.146a.5.5 0 0 1-.708.708L8 8.707l-5.146 5.147a.5.5 0 0 1-.708-.708L7.293 8z" />
                    </svg>
                  </span>
                  <div className="top-heading">
                    <h3>Personal Information</h3>
                  </div>
                  <div className="personinformation-main">
                    <div className="form-flex">
                      <div className="form-inner-flex-100">
                        <div className="form-inputs">
                          <label className="form-label">Select Document</label>
                          <Select
                            options={Domain}
                            placeholder="Aadhaar Card"
                            onChange={handleDocumentChange}
                            value={Domain.find((option) => option.value === formData.type)}
                          />
                          {errors.type && <p className="error-text">{errors.type}</p>}
                        </div>
                      </div>
                      <div className="form-inner-flex-100">
                        <MediaUploader onChange={handleFileChange} />
                        {errors.file && <p className="error-message">{errors.file}</p>}
                      </div>
                    </div>
                    <div className="personinfo-btn">
                      <button className="btn btn-secondary" onClick={handlePopup}>
                        Cancel
                      </button>
                      <button
                        className="btn btn-primary"
                        onClick={handleSubmit}
                        disabled={isLoading} // ✅ Disable during API call
                      >
                        {isLoading ? "Submitting..." : "Submit"} {/* ✅ Loading text */}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="popup-overlay" onClick={handlePopup}></div>
      </div>

      {/* {showIdeaSharePopup && (
        <IdeaSharePopup />
      )} */}
    </>
  );
};

export default PersonalInformationPopup;
