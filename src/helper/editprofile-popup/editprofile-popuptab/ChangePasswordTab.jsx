import React, { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { profilechangePasswordSchema } from "../../../component/Utils/validation";
import Api from "../../../Apis/Api";
import { toast } from "react-toastify";
const ChangePasswordTab = ({ handlePopup }) => {
  const [showPassword, setShowPassword] = useState({
    current: false,
    new: false,
    confirm: false,
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: zodResolver(profilechangePasswordSchema),
    defaultValues: {
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
    mode: "onChange",
    reValidateMode: "onChange",
    criteriaMode: "firstError",
  });

  const onSubmit = async (data) => {
    try {
      const response = await Api.postWithtoken("auth/profile-change-password", {
        currentPassword: data.currentPassword,
        newPassword: data.newPassword,
        confirmPassword: data.confirmPassword,
      });

      if (response) {
        toast.success("Password changed successfully!");
        reset();
        handlePopup();
      }
    } catch (error) {
      console.error("Error changing password:", error);
    }
  };

  return (
    <div className="changepassword-main">
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="form-flex">
          {/* Current Password */}
          <div className="form-inner-flex-50">
            <div className="form-inputs">
              <label className="form-label">Current password</label>
              <div className="input-wthicon">
                <input
                  type={showPassword.current ? "text" : "password"}
                  placeholder="Current password"
                  {...register("currentPassword")}
                />
                <div
                  className="input-icon"
                  onClick={() =>
                    setShowPassword((prev) => ({
                      ...prev,
                      current: !prev.current,
                    }))
                  }
                >
                  <span>
                    <i
                      className={`fa-regular ${
                        showPassword.current ? "fa-eye-slash" : "fa-eye"
                      }`}
                    ></i>
                  </span>
                </div>
              </div>
              {errors.currentPassword && (
                <p className="error-message">{errors.currentPassword.message}</p>
              )}
            </div>
          </div>

          {/* New Password */}
          <div className="form-inner-flex-50">
            <div className="form-inputs">
              <label className="form-label">New password</label>
              <div className="input-wthicon">
                <input
                  type={showPassword.new ? "text" : "password"}
                  placeholder="New password"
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
                      className={`fa-regular ${
                        showPassword.new ? "fa-eye-slash" : "fa-eye"
                      }`}
                    ></i>
                  </span>
                </div>
              </div>
              {errors.newPassword && (
                <p className="error-message">{errors.newPassword.message}</p>
              )}
            </div>
          </div>

          {/* Confirm Password */}
          <div className="form-inner-flex-50">
            <div className="form-inputs">
              <label className="form-label">Repeat new password</label>
              <div className="input-wthicon">
                <input
                  type={showPassword.confirm ? "text" : "password"}
                  placeholder="Repeat new password"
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
                      className={`fa-regular ${
                        showPassword.confirm ? "fa-eye-slash" : "fa-eye"
                      }`}
                    ></i>
                  </span>
                </div>
              </div>
              {errors.confirmPassword && (
                <p className="error-message">{errors.confirmPassword.message}</p>
              )}
            </div>
          </div>
        </div>

        <div className="editprofile-btn">
          <button type="button" className="btn btn-info" onClick={handlePopup}>
            Cancel
          </button>
          <button type="submit" className="btn btn-primary">
            Update
          </button>
        </div>
      </form>
    </div>
  );
};

export default ChangePasswordTab;
