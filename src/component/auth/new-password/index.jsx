import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate, useLocation } from "react-router-dom";
import { changePasswordSchema } from "../../utils/validation";
import Api from "../../../Apis/Api";
import { toast } from "react-toastify";
import { AuthBg, AuthIcon, AuthLogo } from "../../../assets/images";

const ChangePassword = () => {
  const [showPassword, setShowPassword] = useState({ new: false, confirm: false });
  const navigate = useNavigate();
  const { state } = useLocation();
  const token = state?.token;

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(changePasswordSchema),
    mode: "onChange",
  });

  const onSubmit = async (data) => {
  const passwordData = {
    newPassword: data.newPassword,
    confirmPassword: data.confirmPassword,
  };

  try {
    const response = await Api.changePasswordWithToken(
      "auth/change-password",
      passwordData
    );

    toast.success("Password changed successfully!");
    navigate("/success");

    // 2 minutes ke baad token delete
    setTimeout(() => {
      localStorage.removeItem("changePasswordToken");
    }, 2 * 60 * 1000); // 2 minutes in ms

  } catch (error) {
    console.error("Change Password Error:", error);
    toast.error(error?.response?.data?.message || "Failed to change password");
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
                    <img src={AuthLogo} alt="logo" />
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
                        <img src={AuthIcon} alt="icon" />
                      </span>
                      New Password
                    </h3>
                  </div>

                  <form onSubmit={handleSubmit(onSubmit)}>
                    <div className="auth-card">
                      <div className="auth-card-body">
                        <div className="auth-card-body-inner">
                          <div className="form-flex">
                            {/* New Password */}
                            <div className="form-inner-flex-100">
                              <div className="form-inputs">
                                <label className="form-label">New Password</label>
                                <div className="input-wthicon">
                                  <input
                                    type={showPassword.new ? "text" : "password"}
                                    placeholder="Enter New Password"
                                    {...register("newPassword")}
                                  />
                                  <div
                                    className="input-icon"
                                    onClick={() =>
                                      setShowPassword((prev) => ({
                                        ...prev,
                                        new: !prev.new,
                                      }))
                                    }
                                  >
                                    <span>
                                        <i
                                      className={`fa-regular ${showPassword.new ? "fa-eye-slash" : "fa-eye"
                                        }`}
                                    ></i>
                                    </span>
                                  
                                  </div>
                                </div>
                                {errors.newPassword && (
                                  <p style={{ color: "red" }}>{errors.newPassword.message}</p>
                                )}
                              </div>
                            </div>

                            {/* Confirm Password */}
                            <div className="form-inner-flex-100">
                              <div className="form-inputs">
                                <label className="form-label">Confirm Password</label>
                                <div className="input-wthicon">
                                  <input
                                    type={showPassword.confirm ? "text" : "password"}
                                    placeholder="Confirm Password"
                                    {...register("confirmPassword")}
                                  />
                                  <div
                                    className="input-icon"
                                    onClick={() =>
                                      setShowPassword((prev) => ({
                                        ...prev,
                                        confirm: !prev.confirm,
                                      }))
                                    }
                                  >
                                    <span>
                                        <i
                                      className={`fa-regular ${showPassword.confirm ? "fa-eye-slash" : "fa-eye"
                                        }`}
                                    ></i>
                                    </span>
                                   
                                  </div>
                                </div>
                                {errors.confirmPassword && (
                                  <p style={{ color: "red" }}>{errors.confirmPassword.message}</p>
                                )}
                              </div>
                            </div>
                          </div>

                          <div className="auth-btn">
                            <button type="submit" className="btn btn-primary">
                              Update Password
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

export default ChangePassword;
