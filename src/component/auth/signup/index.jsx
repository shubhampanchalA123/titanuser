import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signupSchema } from "../../utils/validation";
import AnimatedText from "../../utils/AnimationText";
import { AuthBg, AuthIcon, AuthLogo } from "../../../assets/images";
import {
  SvgGoogleIcon,
  SvgDashLinkdinIcon,
} from "../../../assets/svg-files/SvgFiles";
import "react-phone-number-input/style.css";
import PhoneInput, { parsePhoneNumber } from "react-phone-number-input";
import { toast } from "react-toastify";
import Api from "../../../Apis/Api";

const SignUp = () => {
  const [selected, setSelected] = useState("USER");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false); // Added for better UX
  const navigate = useNavigate();

  // react-hook-form setup
  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
    trigger,
  } = useForm({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      role: "USER",
      privacyPolicy: false,
      phoneNumber: "",
    },
    mode: "onChange",
  });

  // Watch phone number for react-phone-number-input
  const phoneNumber = watch("phoneNumber");

  // Handle role change to sync with form state
  const handleRoleChange = (role) => {
    setSelected(role);
    setValue("role", role);
  };

  // Form submit handler
  const onSubmit = async (data) => {
    const roleInUpperCase = data.role.toUpperCase();

    // Parse phone number to extract country code and number
    let countryCode = "";
    let phone = data.phoneNumber || "";
    if (data.phoneNumber) {
      const parsedNumber = parsePhoneNumber(data.phoneNumber);
      if (parsedNumber) {
        countryCode = parsedNumber.countryCallingCode
          ? `+${parsedNumber.countryCallingCode}`
          : "";
        phone = parsedNumber.nationalNumber || "";
      }
    }

    const formData = {
      role: roleInUpperCase,
      firstName: data.firstName,
      lastName: data.lastName,
      email: data.email,
      password: data.password,
      countryCode, // Add country code as a separate key
      phone, // Add phone number without country code
    };

    try {
      setLoading(true);
      // Register the user
      const response = await Api.post("auth/signUp", formData);
      toast.success(response.message);
      // Navigate to otp-password page with user data
      navigate("/otp-password", { state: { userData: formData } });
    } catch (error) {
      console.error("Signup Error:", error);
      toast.error(
        error.response?.data?.message ||
        "Registration failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const togglePasswordVisibility = () => {
    setShowPassword((prev) => !prev);
  };

  console.log("Selected Role:", selected);
  const handleGoogleSignIn = () => {
    const googleUrl = `https://titan-node.codemeg.com/api/auth/google-signin?role=${selected}`;
    window.location.href = googleUrl;
  };


  const handleLinkedInSignIn = () => {
  const linkedInUrl = `https://titan-node.codemeg.com/api/auth/linkedin-signin?role=${selected}`;
  window.location.href = linkedInUrl;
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
                      Hey! Welcome to Titan Ideas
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
                      Register Now
                    </h3>
                  </div>
                  <div className="auth-card">
                    <div className="auth-card-body">
                      <div className="auth-card-body-inner">
                        <form onSubmit={handleSubmit(onSubmit)}>
                          <div className="select-tabbing">
                            <div className="radio-tab-group">
                              <label
                                className={`radio-tab ${selected === "USER" ? "active" : ""
                                  }`}
                              >
                                <input
                                  type="radio"
                                  value="USER"
                                  {...register("role")}
                                  onChange={() => handleRoleChange("USER")}
                                  checked={selected === "USER"}
                                />
                                <span className="custom-radio"></span>
                                User
                              </label>
                              <label
                                className={`radio-tab ${selected === "EXPERT" ? "active" : ""
                                  }`}
                              >
                                <input
                                  type="radio"
                                  value="EXPERT"
                                  {...register("role")}
                                  onChange={() => handleRoleChange("EXPERT")}
                                  checked={selected === "EXPERT"}
                                />
                                <span className="custom-radio"></span>
                                Expert
                              </label>
                            </div>
                            {errors.role && (
                              <p style={{ color: "red" }}>
                                {errors.role.message}
                              </p>
                            )}
                          </div>
                          <div className="form-flex">
                            <div className="form-inner-flex-50">
                              <label className="form-label">First Name</label>
                              <input
                                type="text"
                                placeholder="First Name"
                                {...register("firstName")}
                              />
                              {errors.firstName && (
                                <p style={{ color: "red" }}>
                                  {errors.firstName.message}
                                </p>
                              )}
                            </div>
                            <div className="form-inner-flex-50">
                              <label className="form-label">Last Name</label>
                              <input
                                type="text"
                                placeholder="Last Name"
                                {...register("lastName")}
                              />
                              {errors.lastName && (
                                <p style={{ color: "red" }}>
                                  {errors.lastName.message}
                                </p>
                              )}
                            </div>
                            <div className="form-inner-flex-100">
                              <label className="form-label">Email</label>
                              <input
                                type="email"
                                placeholder="you@company.com"
                                {...register("email")}
                              />
                              {errors.email && (
                                <p style={{ color: "red" }}>
                                  {errors.email.message}
                                </p>
                              )}
                            </div>
                            <div className="form-inner-flex-100">
                              <div className="form-inputs">
                                <label className="form-label">Password</label>
                                <div className="input-wthicon">
                                  <input
                                    type={showPassword ? "text" : "password"}
                                    placeholder="Enter Your Password"
                                    {...register("password")}
                                  />
                                  <div
                                    className="input-icon"
                                    onClick={togglePasswordVisibility}
                                    role="button"
                                    tabIndex={0}
                                    aria-label={
                                      showPassword
                                        ? "Hide password"
                                        : "Show password"
                                    }
                                  >
                                    <span
                                      style={{
                                        display: showPassword ? "none" : "",
                                      }}
                                    >
                                      <i className="fa-regular fa-eye"></i>
                                    </span>
                                    <span
                                      style={{
                                        display: showPassword ? "" : "none",
                                      }}
                                    >
                                      <i className="fa-regular fa-eye-slash"></i>
                                    </span>
                                  </div>
                                </div>
                                    {errors.password && (
                                  <p style={{ color: "red" }}>
                                    {errors.password.message}
                                  </p>
                                )}
                              </div>
                            </div>
                            <div className="form-inner-flex-100">
                              <label className="form-label">Phone Number</label>
                              <PhoneInput
                                placeholder="Enter phone number"
                                value={phoneNumber}
                                onChange={(value) => {
                                  setValue("phoneNumber", value || "");
                                  trigger("phoneNumber");
                                }}
                                defaultCountry="IN"
                                international
                                countryCallingCodeEditable={false}
                              />
                              {errors.phoneNumber && (
                                <p style={{ color: "red" }}>
                                  {errors.phoneNumber.message}
                                </p>
                              )}
                            </div>
                          </div>
                          <div className="auth-privacy-check">
                            <div className="chkbx-main">
                              <label>
                                <input
                                  type="checkbox"
                                  {...register("privacyPolicy")}
                                />
                                <span>
                                  <em></em>
                                </span>
                              </label>
                            </div>
                            <p>
                              You agree to our friendly{" "}
                              <Link to="#">privacy policy</Link>.
                            </p>
                            {errors.privacyPolicy && (
                              <p style={{ color: "red" }}>
                                {errors.privacyPolicy.message}
                              </p>
                            )}
                          </div>
                          <div className="auth-btn">
                            <button
                              type="submit"
                              className="btn btn-primary"
                              disabled={loading}
                            >
                              {loading
                                ? "Processing..."
                                : "Continue for SignUp"}
                            </button>
                          </div>
                          <div className="donthave-account">
                            <p>
                              Already have an account?{" "}
                              <Link to="/login">Login</Link>
                            </p>
                          </div>
                          <div className="auth-divided">
                            <p>Or With</p>
                          </div>
                          <div className="socail-list">
                            <div className="auth-socaillink">
                              <button
                                type="button"
                                className="btn btn-secondary"
                                onClick={handleGoogleSignIn}
                              >
                                <span>
                                  <SvgGoogleIcon />
                                </span>
                                Sign in with Google
                              </button>
                            </div>
                            <div className="auth-socaillink">
                              <button
                                type="button"
                                className="btn btn-secondary"
                                onClick={handleLinkedInSignIn}
                              >
                                <span>
                                  <SvgDashLinkdinIcon />
                                </span>
                                Sign in with Linkedin
                              </button>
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
        </div>
      </div>
    </div>
  );
};

export default SignUp;
