import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { expertVerificationSchema } from "../../utils/validation";
import { AuthBg, AuthIcon, AuthLogo } from "../../../assets/images";
import { toast } from "react-toastify";
import Api from "../../../Apis/Api";
import AnimatedText from "../../utils/AnimationText";
import { jwtDecode } from "jwt-decode";

const ExpertVerification = () => {
  const { state } = useLocation();
  const navigate = useNavigate();

  // Retrieve expertData from TellUs page
  const expertData = state?.expertData || {};

  console.log("Expert Data:", expertData);
  // Setup react-hook-form with zod validation
  const { 
    control, 
    register, 
    handleSubmit, 
    formState: { errors } 
  } = useForm({
    resolver: zodResolver(expertVerificationSchema),
    defaultValues: {
      certificate: null,
      linkedinLink: "",
      githubLink: "",
      portfolioLink: "",
    },
    mode: "onChange", // Enable real-time validation
  });



  // Form submission handler
  const onSubmit = async (data) => {
    const formData = new FormData();

    // Append the certificate file if provided
    if (data.certificate) {
      formData.append("certificates", data.certificate); // Use singular key to match schema
    }

    console.log(formData.get("certificates"));

    // Append other form fields
    formData.append("linkedinLink", data.linkedinLink || "");
    formData.append("githubLink", data.githubLink || "");
    formData.append("portfolioLink", data.portfolioLink || "");

    // Append expertData fields (from SignUp and TellUs)
    Object.entries(expertData).forEach(([key, value]) => {
      formData.append(
        key,
        Array.isArray(value) ? JSON.stringify(value) : value
      );
    });

    try {
      // Call the signup API with FormData
      const response = await Api.postWithtoken("auth/tellUs", formData)
     
    //  const token = localStorage.getItem("UserToken");
    //   const decodedToken = jwtDecode(token); 
     
    //   if(decodedToken.role == "EXPERT"){
    //       if (decodedToken?.id) localStorage.setItem("UserId", decodedToken.id);
    //       if (decodedToken?.role) localStorage.setItem("userRole", decodedToken.role);
    //   }

      localStorage.removeItem("UserToken");

      toast.success(response?.message);

        navigate("/verification-success")
    } catch (error) {
      console.error("Signup Error:", error);
      toast.error(error?.message);
    }
  };

  return (
    <div className="auth-wrapper auth-wrp-hght">
      <div className="auth-wrapper-inner">
        <div className="auth-flex">
          <div className="auth-flex-50">
            <div
              className="auth-discription-image"
              style={{ backgroundImage: `url(${AuthBg})` }}
            >
              <div className="auth-discrption">
                <div className="auth-discrption-inner">
                  <div className="auth-logo">
                    <img src={AuthLogo} alt="Titan Ideas Logo" />
                  </div>
                  <div className="auth-content">
                    <h4>
                      <AnimatedText text="Hey! Welcome to Titan Ideas" />
                    </h4>
                    <p>Join Us and give information to people</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="auth-flex-50">
            <div className="auth-main">
              <div className="auth-form-main">
                <div className="auth-inner-main auth-hgt-st">
                  <div className="auth-top-main">
                    <h3>
                      <span>
                        <img src={AuthIcon} alt="Auth Icon" />
                      </span>
                      Verification for Expert
                    </h3>
                  </div>
                  <div className="auth-card">
                    <div className="auth-card-body">
                      <div className="auth-card-body-inner">
                        <form onSubmit={handleSubmit(onSubmit)}>
                          <div className="form-flex">
                            <div className="form-inner-flex-100">
                              <label className="form-label">Certificate</label>
                              <Controller
                                name="certificate"
                                control={control}
                                render={({ field }) => (
                                  <input
                                    type="file"
                                    onChange={(e) => field.onChange(e.target.files[0] || null)}
                                  />
                                )}
                              />
                              {errors.certificate && (
                                <p style={{ color: "red" }}>{errors.certificate.message}</p>
                              )}
                            </div>
                            <div className="form-inner-flex-100">
                              <label className="form-label">LinkedIn Link</label>
                              <input
                                type="text"
                                placeholder="https://linkedin.com/in/your-profile"
                                {...register("linkedinLink")}
                              />
                              {errors.linkedinLink && (
                                <p style={{ color: "red" }}>{errors.linkedinLink.message}</p>
                              )}
                            </div>
                            <div className="form-inner-flex-100">
                              <label className="form-label">GitHub</label>
                              <input
                                type="text"
                                placeholder="https://github.com/your-profile"
                                {...register("githubLink")}
                              />
                              {errors.githubLink && (
                                <p style={{ color: "red" }}>{errors.githubLink.message}</p>
                              )}
                            </div>
                            <div className="form-inner-flex-100">
                              <label className="form-label">Portfolio Link</label>
                              <input
                                type="text"
                                placeholder="https://your-portfolio.com"
                                {...register("portfolioLink")}
                              />
                              {errors.portfolioLink && (
                                <p style={{ color: "red" }}>{errors.portfolioLink.message}</p>
                              )}
                            </div>
                          </div>
                          <div className="auth-btn">
                            <button type="submit" className="btn btn-primary">
                              Continue
                            </button>
                          </div>
                        </form>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExpertVerification;