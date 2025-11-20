import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { forgotPasswordSchema } from "../../utils/validation";
import { useNavigate } from "react-router-dom";
import { AuthBg, AuthIcon, AuthLogo } from "../../../assets/images";
import Api from "../../../Apis/Api"; // ✅ API helper import
import { toast } from "react-toastify";

const ForgotPassword = () => {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: {
      email: "",
    },
  });

  const onSubmit = async (data) => {
    const email = data.email;

    const payload = {
      email,
      purpose: "FORGOT",
    };

    try {
      // ✅ API call
      const response = await Api.post("auth/sendOtp", payload);

      console.log("Forgot Password Response:", response);
      toast.success("OTP sent to your email!");

      // ✅ Navigate with `forgotData`
      navigate("/otp-password", {
        state: {
          forgotData: {
            email,
            purpose: "FORGOT",
            navigateTo: "new-password", // Specify the next step
          },

        },
      });
    } catch (error) {
      console.error("Forgot Password Error:", error);
      toast.error("Failed to send OTP. Please try again.");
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
                    <img src={AuthLogo} alt="" />
                  </div>
                  <div className="auth-content">
                    <h4>Hey! Welcome to Titan Ideas</h4>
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
                        <img src={AuthIcon} alt="" />
                      </span>
                      Reset Password
                    </h3>
                    <p>
                      Enter your email for the verification process, we will
                      send a 4-digit code to your email.
                    </p>
                  </div>

                  <form onSubmit={handleSubmit(onSubmit)}>
                    <div className="auth-card">
                      <div className="auth-card-body">
                        <div className="auth-card-body-inner">
                          <div className="form-flex">
                            <div className="form-inner-flex-100">
                              <label className="form-label">Email</label>
                              <input
                                type="text"
                                placeholder="Enter your registered email"
                                {...register("email")}
                              />
                              {errors.email && (
                                <p style={{ color: "red" }}>{errors.email.message}</p>
                              )}
                            </div>
                          </div>
                          <div className="auth-btn">
                            <button type="submit" className="btn btn-primary">
                              Continue
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </form>

                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
