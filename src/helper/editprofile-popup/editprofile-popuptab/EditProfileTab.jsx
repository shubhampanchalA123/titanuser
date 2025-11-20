import React, { useState, useEffect, useCallback } from "react";
import { useDispatch } from "react-redux";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { editProfileSchema } from "../../../component/Utils/validation";
import "react-phone-number-input/style.css";
import PhoneInput, { parsePhoneNumber } from "react-phone-number-input";
import {
  updateProfile,
  fetchProfile,
} from "../../../Redux-store/Slices/UserProfile";
import { toast } from "react-toastify";

const EditProfileTab = ({ profile, handlePopup }) => {
  const dispatch = useDispatch();
  const [defaultCountry, setDefaultCountry] = useState("IN");
  const [isSubmitting, setIsSubmitting] = useState(false);
 const userId = localStorage.getItem("UserId");
  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
    setValue,
    watch,
    trigger,
    reset,
  } = useForm({
    resolver: zodResolver(editProfileSchema),
    defaultValues: {
      firstName: profile?.firstName || "",
      lastName: profile?.lastName || "",
      email: profile?.email || "",
      phone: profile?.phone ? `${profile.countryCode}${profile.phone}` : "",
      about: profile?.about || "",
    },
    mode: "onChange",
  });

  const phone = watch("phone");

  useEffect(() => {
    console.log("Form Errors:", errors);
    console.log("Is Valid:", isValid);
  }, [errors, isValid]);

  useEffect(() => {
    if (profile?.countryCode && profile?.phone) {
      const fullPhoneNumber = `${profile.countryCode}${profile.phone}`;
      setValue("phone", fullPhoneNumber, { shouldValidate: true });
      const parsedNumber = parsePhoneNumber(fullPhoneNumber);
      if (parsedNumber?.country) {
        setDefaultCountry(parsedNumber.country);
      }
    }
  }, [profile?.countryCode, profile?.phone, setValue]);

  const parsePhone = useCallback((phoneValue) => {
    if (!phoneValue) return { countryCode: "", phoneNumber: "" };
    const parsedNumber = parsePhoneNumber(phoneValue);
    return {
      countryCode: parsedNumber?.countryCallingCode
        ? `+${parsedNumber.countryCallingCode}`
        : "",
      phoneNumber: parsedNumber?.nationalNumber || "",
    };
  }, []);

  const onSubmit = async (data) => {
    if (!isValid) {
      toast.warn("Please fix all form errors before submitting.");
      console.log("Validation errors:", errors);
      return;
    }

    setIsSubmitting(true);

    try {
      const { countryCode, phoneNumber } = parsePhone(data.phone || "");
      const formData = {
        firstName: data.firstName,
        lastName: data.lastName,
        countryCode,
        phone: phoneNumber,
        about: data.about,
      };

      console.log("Submitting form data:", formData);
      const result = await dispatch(updateProfile(formData)).unwrap();
      console.log("Update Profile API response:", result);

      // Fetch profile to ensure complete data
      const fetchResult = await dispatch(fetchProfile(userId)).unwrap();
      console.log("Fetch Profile API response:", fetchResult);

      toast.success("Profile updated successfully!");
      reset();
      handlePopup();
    } catch (error) {
      console.error("Profile update failed:", error);
      toast.error(
        error.message || "Failed to update profile. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="editprofile-form"
      noValidate
    >
      <div className="form-flex">
        <div className="form-inner-flex-50">
          <div className="form-inputs">
            <label className="form-label">First Name</label>
            <input
              type="text"
              placeholder="Your First Name"
              {...register("firstName")}
              disabled={isSubmitting}
            />
            {errors.firstName && (
              <p className="error-message">{errors.firstName.message}</p>
            )}
          </div>
        </div>
        <div className="form-inner-flex-50">
          <div className="form-inputs">
            <label className="form-label">Last Name</label>
            <input
              type="text"
              placeholder="Your Last Name"
              {...register("lastName")}
              disabled={isSubmitting}
            />
            {errors.lastName && (
              <p className="error-message">{errors.lastName.message}</p>
            )}
          </div>
        </div>
        <div className="form-inner-flex-50">
          <div className="form-inputs">
            <label className="form-label">Email Address</label>
            <input
              type="email"
              placeholder="xyz@gmail.com"
              {...register("email")}
              disabled={true} // Always disabled to make it non-editable
            />
            {errors.email && (
              <p className="error-message">{errors.email.message}</p>
            )}
          </div>
        </div>
        <div className="form-inner-flex-50">
          <div className="form-inputs">
            <label className="form-label">Phone Number</label>
            <PhoneInput
              placeholder="Enter phone number"
              value={phone}
              onChange={(value) => {
                setValue("phone", value, { shouldValidate: true });
                trigger("phone"); // immediately trigger validation
              }}
              defaultCountry={defaultCountry}
              international
              countryCallingCodeEditable={false}
              disabled={isSubmitting}
            />
            {errors.phone && (
              <p className="error-message">{errors.phone.message}</p>
            )}
          </div>
        </div>
        <div className="form-inner-flex-100">
          <div className="form-inputs">
            <label className="form-label">About</label>
            <textarea
              placeholder="Tell us about yourself..."
              rows={4}
              {...register("about")}
              disabled={isSubmitting}
            />
            {errors.about && (
              <p className="error-message">{errors.about.message}</p>
            )}
          </div>
        </div>
      </div>
      <div className="editprofile-btn">
        <button
          type="button"
          className="btn btn-info"
          onClick={handlePopup}
          disabled={isSubmitting}
        >
          Cancel
        </button>
        <button
          type="submit"
          className="btn btn-primary"
          disabled={isSubmitting || !isValid}
        >
          {isSubmitting ? "Updating..." : "Update"}
        </button>
      </div>
    </form>
  );
};

export default EditProfileTab;
