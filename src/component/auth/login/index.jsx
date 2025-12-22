import React, { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "react-toastify";
import { loginSchema } from "../../utils/validation";
import { AuthBg, AuthIcon, AuthLogo } from "../../../assets/images";
import {
  SvgGoogleIcon,
  SvgDashLinkdinIcon,
} from "../../../assets/svg-files/SvgFiles";
import Api from "../../../Apis/Api";
import AnimatedText from "../../utils/AnimationText";
import { jwtDecode } from "jwt-decode";

const Login = () => {
  const [selected, setSelected] = useState("USER");
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      role: "USER",
      email: "",
      password: "",
    },
  });

  const togglePasswordVisibility = () => {
    setShowPassword((prev) => !prev);
  };

  const handleRoleChange = (role) => {
    setSelected(role);
    setValue("role", role);
  };

  const handleGoogleSignIn = () => {
    const baseURL = import.meta.env.VITE_BASEURL;
    const googleUrl = `${baseURL}auth/google-signin?role=${selected}`;
    window.location.href = googleUrl;
  };

  const handleLinkedInSignIn = () => {
    const baseURL = import.meta.env.VITE_BASEURL;
    const linkedInUrl = `${baseURL}auth/linkedin-signin?role=${selected}`;
    window.location.href = linkedInUrl;
  };


  const decodeAndRedirect = (token, userId) => {
    try {
      const decoded = jwtDecode(token);
      const { id, role, isProfileComplete, isApproved } = decoded;
      console.log("Decoded Token hai yha:", decoded);
      if (role === "USER") {
        if (!isProfileComplete) {
          toast.error("Please complete your profile before proceeding.");
          navigate("/tell-us");
        } else {
          localStorage.setItem("UserId", userId || id);
          localStorage.setItem("userRole", role);
          navigate("/home");
          toast.success("you are successfully logged in");
        }
      } else if (role === "EXPERT") {
        if (!isProfileComplete) {
          toast.error("Please complete your profile before proceeding.");
          navigate("/tell-us");
        } else if (isApproved === "REJECTED") {
          toast.error("Your profile has been rejected. Please contact support.");
        }
        else {
          localStorage.setItem("UserId", userId || id);
          localStorage.setItem("userRole", role);
          navigate("/home");
        }
      }
    } catch (error) {
      console.error("Token decoding failed:", error);
      toast.error("Invalid token. Please try again.");
    }
  };

  const handleToken = () => {
    const queryParams = new URLSearchParams(location.search);
    const tokenFromQuery = queryParams.get("token");
    const userId = queryParams.get("userId");

    if (tokenFromQuery && typeof tokenFromQuery === "string" && tokenFromQuery.trim() !== "" && userId) {
      localStorage.setItem("UserToken", tokenFromQuery);
      console.log("Token saved to localStorage:", tokenFromQuery);
      window.history.replaceState({}, document.title, location.pathname);
      decodeAndRedirect(tokenFromQuery, userId);
      return true;
    }

    const storedToken = localStorage.getItem("UserToken");
    if (storedToken) {
      const storedUserId = localStorage.getItem("UserId");
      decodeAndRedirect(storedToken, storedUserId);
      return true;
    }

    return false;
  };

  const onSubmit = async (data) => {
    try {
      const response = await Api.post("auth/login", {
        role: data.role,
        email: data.email,
        password: data.password,
      });

      console.log("Form Data:", response.data);

      if (response?.data?.token) {
        localStorage.setItem("UserToken", response.data.token);
        decodeAndRedirect(response.data.token, response.data.userId);
      } else {
        toast.error(response?.message || "No token received.");
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || "Login failed. Please try again.");
    }
  };

  useEffect(() => {
    handleToken();
  }, []);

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
                      Login
                    </h3>
                  </div>
                  <div className="auth-card">
                    <div className="auth-card-body">
                      <div className="auth-card-body-inner">
                        <form onSubmit={handleSubmit(onSubmit)}>
                          <div className="select-tabbing">
                            <div className="radio-tab-group">
                              <label
                                className={`radio-tab ${selected === "USER" ? "active" : ""}`}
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
                                className={`radio-tab ${selected === "EXPERT" ? "active" : ""}`}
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
                              <p style={{ color: "red" }}>{errors.role.message}</p>
                            )}
                          </div>
                          <div className="form-flex">
                            <div className="form-inner-flex-100">
                              <label className="form-label">Email</label>
                              <input
                                type="email"
                                placeholder="you@company.com"
                                {...register("email")}
                              />
                              {errors.email && (
                                <p style={{ color: "red" }}>{errors.email.message}</p>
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
                                    type="button"
                                    className="input-icon"
                                    onClick={togglePasswordVisibility}
                                    aria-label={showPassword ? "Hide password" : "Show password"}
                                  >
                                    <span style={{ display: showPassword ? "none" : "" }}>
                                      <i className="fa-regular fa-eye"></i>
                                    </span>
                                    <span style={{ display: showPassword ? "" : "none" }}>
                                      <i className="fa-regular fa-eye-slash"></i>
                                    </span>
                                  </div>
                                </div>
                                {errors.password && (
                                  <p style={{ color: "red" }}>{errors.password.message}</p>
                                )}
                              </div>
                            </div>
                          </div>
                          <div className="frgot-btn">
                            <Link to="/reset-password">Forgot Password?</Link>
                          </div>
                          <div className="auth-btn">
                            <button type="submit" className="btn btn-primary">
                              Login
                            </button>
                          </div>
                          <div className="donthave-account">
                            <p>
                              New to Titan? <Link to="/sign-up">Sign Up Here</Link>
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
                                Sign in with LinkedIn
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

export default Login;