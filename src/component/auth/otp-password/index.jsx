import React, { useState, useEffect } from "react";
import { AuthBg, AuthIcon, AuthLogo } from "../../../assets/images";
import "react-phone-number-input/style.css";
import OTPInput from "react-otp-input";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { otpSchema } from "../../utils/validation";
import { toast } from "react-toastify";
import Api from "../../../Apis/Api";

const Index = () => {
  const [otp, setOtp] = useState("");
  const [timer, setTimer] = useState(30); // Timer starts at 30 seconds
  const [canResend, setCanResend] = useState(false); // Control resend link
  const { state } = useLocation();
  const navigate = useNavigate();

  // ✅ Merge both types of data
  const userData = state?.userData || {};
  const forgotData = state?.forgotData || {};
  // const expertData = state?.expertData || {};
  // ✅ Email and purpose extraction with fallback
  // const email = forgotData?.email || userData?.email || expertData?.email || "";
  const email = forgotData?.email || userData?.email || "";

  // If no purpose is passed (e.g., during forgot password), default to "RESEND"
  let purpose = forgotData?.purpose || "RESEND";

  // console.log(forgotData ," forgotData");
  // console.log(expertData ," expertData");
  // console.log(userData ," userData");
  // react-hook-form setup
  const {
    setValue,
    handleSubmit,
    formState: { errors },
    trigger,
  } = useForm({
    resolver: zodResolver(otpSchema),
    defaultValues: { otp: "" },
    mode: "onChange",
  });

  // Timer countdown effect
  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
      return () => clearInterval(interval);
    } else {
      setCanResend(true); // Enable resend link when timer reaches 0
    }
  }, [timer]);

  // Format timer as MM:SS
  const formatTimer = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs
      .toString()
      .padStart(2, "0")}`;
  };

  // Form submit handler
  const onSubmit = async (data) => {

    if (!email) {
      toast.error("Email not found. Please start the process again.");
      return;
    }

    const payload = {
      email: email,
      validOtp: data.otp,
    };

    try {
      const response = await Api.post("auth/verify-otp", payload);
      toast.success(response?.message);
      localStorage.setItem("UserToken", response?.token);

      navigate("/tell-us", { state: { userData } }); // Pass userData to the next page

      if (forgotData?.purpose) {
        localStorage.setItem("changePasswordToken", response?.token);

        // 2 minutes ke baad token delete
        setTimeout(() => {
          localStorage.removeItem("changePasswordToken");
        }, 2 * 60 * 1000); // 5 minutes in ms


        if (forgotData?.navigateTo === "new-password") {
          navigate("/new-password");
        }
      }

      // if (userData?.role == "USER") {
      //   navigate("/login")
      // }
      // else if (expertData?.role == "EXPERT") {
      //   navigate("/verification-success"); // Navigate to reset password
      // }
    } catch (error) {
      console.error("OTP Verification Error:", error);
      toast.error(error?.message );
    }
  };

  // resend OTP handler
  const handleResendOtp = async () => {
    if (!email) {
      toast.error("Email not found. Please start the process again.");
      return;
    }

    const sendOtpData = {
      email,
      purpose,
    };

    try {
      await Api.post("auth/sendOtp", sendOtpData);
      toast.success("OTP has been sent to your email.");
      setTimer(30);
      setCanResend(false);
    } catch (error) {
      console.error("Resend OTP Error:", error);
      toast.error(error?.message);
    }
  };

  return (
    <>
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
                        Verification
                      </h3>
                      <p>
                        We’ve sent a 4-digit code to {email || "your device"}.
                        Enter the code below to verify.
                      </p>
                    </div>
                    <form onSubmit={handleSubmit(onSubmit)}>
                      <div className="otp-input">
                        <OTPInput
                          containerStyle="otp-flex"
                          value={otp}
                          onChange={(value) => {
                            setOtp(value);
                            setValue("otp", value);
                            trigger("otp"); // Trigger validation on change
                          }}
                          numInputs={4}
                          renderSeparator={""}
                          skipDefaultStyles={true}
                          renderInput={(props) => (
                            <input
                              {...props}
                              placeholder="-"
                              inputMode="numeric"
                              pattern="[0-9]*"
                              onKeyPress={(e) => {
                                if (!/[0-9]/.test(e.key)) {
                                  e.preventDefault();
                                }
                              }}
                            />
                          )}
                        />
                        {errors.otp && (
                          <p style={{ color: "red" }}>{errors.otp.message}</p>
                        )}
                      </div>
                      <div className="otp-timer">
                        <span>{formatTimer(timer)}</span>
                      </div>
                      <div className="auth-btn">
                        <button type="submit" className="btn btn-primary">
                          Continue
                        </button>
                      </div>
                      <div className="donthave-account">
                        <p>
                          If you didn’t receive a code!{" "}
                          {canResend ? (
                            <span
                              onClick={handleResendOtp}
                              style={{
                                color: "#007bff",
                                cursor: "pointer",
                                fontWeight: "500",
                              }}
                            >
                              Resend
                            </span>
                          ) : (
                            <span style={{ color: "#999" }}>Resend</span>
                          )}
                        </p>
                      </div>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Index;
