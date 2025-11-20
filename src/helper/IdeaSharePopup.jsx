import React, { useState, useEffect } from "react";
import Select from "react-select";
import { useDispatch, useSelector } from "react-redux";
import { fetchDomains } from "../Redux-store/Slices/AllDomainsSlice";
import { createPost } from "../Redux-store/Slices/postCreationSlice";
import { ideaShareSchema } from "../component/Utils/Validation";
import MediaUploader from "./MediaUploader";
import { toast } from "react-toastify";
import WarningPopup from "./WarningPopup";
import { setIdeaForm } from "../Redux-store/Slices/PaidPostSlice";

const IdeaSharePopup = ({ handlePopup }) => {
  const dispatch = useDispatch();
  const { domains, loading, error } = useSelector((state) => state.domains);
const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    domainId: "",
    title: "",
    description: "",
    files: [],
    postType: "NORMALPOST",
  });


  const [errors, setErrors] = useState({});
  const [showWarningPopup, setShowWarningPopup] = useState(false);

  useEffect(() => {
    dispatch(fetchDomains());
  }, [dispatch]);

  const getDomainOptions = () => {
    if (loading) return [{ value: "", label: "Loading..." }];
    if (error || !domains?.length) return [{ value: "", label: "No domains available" }];
    return domains.map(domain => ({ value: domain.id, label: domain.domainTitle }));
  };

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    setErrors(prev => ({ ...prev, [field]: "" }));
  };

  const handleFileChange = (files) => {
    handleChange("files", files);
  };

  // ✅ Validate only and open popup
  const handleValidationAndPopup = () => {
    const validation = ideaShareSchema.safeParse(formData);

    if (!validation.success) {
      const errorMessages = {};
      const fieldErrors = validation.error.flatten().fieldErrors;
      for (const [key, value] of Object.entries(fieldErrors)) {
        errorMessages[key] = Array.isArray(value) ? value[0] : value;
      }
      setErrors(errorMessages);
      return;
    }

    setErrors({});

    // ✅ Dispatch to Redux (excluding postType)

  const payload = {
      domainId: formData.domainId,
      postTitle: formData.title,
      description: formData.description,
      postMedia: formData.files,
      postType: formData.postType,
    };

    console.log("Dispatching payload:", payload);
    dispatch(setIdeaForm(payload));

    setShowWarningPopup(true);
  };

  // ✅ Actual Submit after popup confirmation
const handleSubmit = async () => {
  setIsSubmitting(true); // ✅ show loading

  const apiFormData = new FormData();
  apiFormData.append("domainId", formData.domainId);
  apiFormData.append("postTitle", formData.title);
  apiFormData.append("description", formData.description);
  apiFormData.append("postType", formData.postType);
  formData.files.forEach(file => apiFormData.append("postMedia", file));

  try {
    await dispatch(createPost(apiFormData)).unwrap();
    toast.success("Idea shared successfully!");
    handlePopup();
    setFormData({
      domainId: "",
      title: "",
      description: "",
      files: [],
      postType: "NORMALPOST",
    });
    setErrors({});
    setShowWarningPopup(false);
  } catch (error) {
    console.log("Submission Error:", error);
  } finally {
    setIsSubmitting(false); // ✅ stop loading
  }
};


  const handleWarningPopupToggle = () => {
    setShowWarningPopup(prev => !prev);
  };

  return (
    <div className="main-popup ideashare-popup">
      <div className="lm-outer">
        <div className="lm-inner">
          <div className="popup-inner">
            <div className="shareideas-main">
              <div className="shareideas-form">
                  <button className="back-arrow-btn" onClick={handlePopup}> Back</button>
                <div className="shareideas-heading relative-heading">
                  <h3>Share an Idea</h3>
                  <p>Take Your Idea Further, Faster with Titan</p>
                </div>
                <div className="form-flex">
                  <div className="form-inner-flex-100">
                    <div className="form-inputs">
                      <label className="form-label">Select Domain</label>
                      <Select
                        options={getDomainOptions()}
                        onChange={(option) => handleChange("domainId", option?.value)}
                        value={getDomainOptions().find(opt => opt.value === formData.domainId)}
                      />
                      {errors.domainId && <p className="error-message">{errors.domainId}</p>}
                    </div>
                  </div>

                  <div className="form-inner-flex-100">
                    <div className="form-inputs">
                      <label className="form-label">Title</label>
                      <input
                        type="text"
                        value={formData.title}
                        onChange={(e) => handleChange("title", e.target.value)}
                        placeholder="Title"
                      />
                      {errors.title && <p className="error-message">{errors.title}</p>}
                    </div>
                  </div>

                  <div className="form-inner-flex-100">
                    <div className="form-inputs">
                      <label className="form-label">Description</label>
                      <textarea
                        value={formData.description}
                        onChange={(e) => handleChange("description", e.target.value)}
                        placeholder="Description"
                        className="form-control"
                        rows={4}
                      />
                      {errors.description && <p className="error-message">{errors.description}</p>}
                    </div>
                  </div>
                </div>

                <div className="shareideas-btn">
                 <button className="btn btn-primary" onClick={handleValidationAndPopup} disabled={isSubmitting}>
  {isSubmitting ? "Submitting..." : "Submit"}
</button>

                  <button className="btn btn-secondary" onClick={handlePopup}>Cancel</button>
                </div>
              </div>

              <div className="shareideas-format">
                <div className="format-heading">
                  <h4>Follow the format :</h4>
                  <p>Fill out our simple submission form, based on our guidelines and let our community and experts help you refine it.</p>
                </div>
                <div className="format-list">
                  <p><span></span>Evaluate the impact and scalability of the idea.</p>
                  <p><span></span>Analyse the economic feasibility of the idea.</p>
                  <p><span></span>Evaluate the practical realism of the idea.</p>
                  <p><span></span>Measure the uniqueness and originality of the idea.</p>
                </div>
                <div className="form-inner-flex-100">
                  <div className="form-inputs">
                    <label className="form-label">Upload Files</label>
                    <MediaUploader onChange={handleFileChange} />
                    {errors.files && <p className="error-message">{errors.files}</p>}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="popup-overlay" onClick={handlePopup}></div>

      {showWarningPopup && (
        <WarningPopup handlePopup={handleWarningPopupToggle} handleContinue={handleSubmit} />
      )}
    </div>
  );
};

export default IdeaSharePopup;
