import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { tellUsSchema } from "../../utils/validation";
import { AuthBg, AuthIcon, AuthLogo } from "../../../assets/images";
import Select from "react-select";
import { toast } from "react-toastify";
import Api from "../../../Apis/Api";
import AnimatedText from "../../utils/AnimationText";
import { jwtDecode } from "jwt-decode";
import { useDispatch, useSelector } from "react-redux";
import { fetchDomains } from "../../../Redux-store/Slices/AllDomainsSlice";

// Occupation dropdown options
const OCCUPATION_OPTIONS = [
  { value: "STUDENT", label: "Student" },
  { value: "TEACHER", label: "Teacher" },
  { value: "PROFESSOR", label: "Professor" },
  { value: "SOFTWARE_DEVELOPER", label: "Software Developer" },
  { value: "WEB_DEVELOPER", label: "Web Developer" },
  { value: "DOCTOR", label: "Doctor" },
  { value: "NURSE", label: "Nurse" },
  { value: "ENGINEER", label: "Engineer" },
  { value: "CIVIL_ENGINEER", label: "Civil Engineer" },
  { value: "MECHANICAL_ENGINEER", label: "Mechanical Engineer" },
  { value: "LAWYER", label: "Lawyer" },
  { value: "CHARTERED_ACCOUNTANT", label: "Chartered Accountant" },
  { value: "BUSINESS_OWNER", label: "Business Owner" },
  { value: "SHOPKEEPER", label: "Shopkeeper" },
  { value: "GOVERNMENT_EMPLOYEE", label: "Government Employee" },
  { value: "PRIVATE_EMPLOYEE", label: "Private Employee" },
  { value: "MARKETING_EXECUTIVE", label: "Marketing Executive" },
  { value: "SALES_EXECUTIVE", label: "Sales Executive" },
  { value: "DATA_ANALYST", label: "Data Analyst" },
  { value: "DIGITAL_MARKETER", label: "Digital Marketer" },
  { value: "GRAPHIC_DESIGNER", label: "Graphic Designer" },
  { value: "CONTENT_WRITER", label: "Content Writer" },
  { value: "JOURNALIST", label: "Journalist" },
  { value: "ARCHITECT", label: "Architect" },
  { value: "POLICE_OFFICER", label: "Police Officer" },
  { value: "ARMY_PERSONNEL", label: "Army Personnel" },
  { value: "ELECTRICIAN", label: "Electrician" },
  { value: "PLUMBER", label: "Plumber" },
  { value: "DRIVER", label: "Driver" },
  { value: "MECHANIC", label: "Mechanic" },
  { value: "ACTOR_MODEL", label: "Actor/Musician" },
  { value: "SINGER_MUSICIAN", label: "Singer/Musician" },
  { value: "PHOTOGRAPHER", label: "Photographer" },
  { value: "SOCIAL_MEDIA_INFLUENCER", label: "Social Media Influencer" },
  { value: "FITNESS_TRAINER", label: "Fitness Trainer" },
  { value: "FARMER", label: "Farmer" },
  { value: "HOMEMAKER", label: "Homemaker" },
  { value: "RETIRED", label: "Retired" },
  { value: "UNEMPLOYED", label: "Unemployed" },
  { value: "OTHER", label: "Other (Please Specify)" },
];

// Age group dropdown options
const AGE_GROUP_OPTIONS = [
  { value: "UNDER_18", label: "Under 18" },
  { value: "AGE_18_24", label: "18 - 24" },
  { value: "AGE_25_34", label: "25 - 34" },
  { value: "AGE_35_44", label: "35 - 44" },
  { value: "AGE_45_PLUS", label: "45+" },
];

const TellUs = () => {
  const [selectedInterests, setSelectedInterests] = useState([]);
  const [token, setToken] = useState(null);
  const [role, setRole] = useState("USER");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { domains, loading: isLoadingInterests, error: domainsError } = useSelector((state) => state.domains);

  // Fetch domains from Redux store
  useEffect(() => {
    dispatch(fetchDomains());
  }, [dispatch]);

  // Handle token from query params or localStorage
  const handleToken = () => {
    const queryParams = new URLSearchParams(location.search);
    const tokenFromQuery = queryParams.get("token");
    const userId = queryParams.get("userId");
    const roleFromQuery = queryParams.get("role");

    if (
      tokenFromQuery && 
      typeof tokenFromQuery === "string" &&
      tokenFromQuery.trim() !== "" &&
      userId
    ) {
      localStorage.setItem("UserToken", tokenFromQuery);
      window.history.replaceState({}, document.title, location.pathname);
      return tokenFromQuery;
    }

    const storedToken = localStorage.getItem("UserToken");
    return storedToken;
  };

  // Run token handling and decode
  useEffect(() => {
    const selectedToken = handleToken();

    if (
      selectedToken &&
      typeof selectedToken === "string" &&
      selectedToken.trim() !== ""
    ) {
      setToken(selectedToken);
      try {
        const decodedToken = jwtDecode(selectedToken);
        setRole(decodedToken.role);
      } catch (error) {
        toast.error("Invalid token. Please log in again.");
        localStorage.removeItem("UserToken");
        navigate("/login");
      }
    } else {
      toast.error("Please log in again.");
      navigate("/login");
    }
  }, [location, navigate]);

  // Show error from domains fetch
  useEffect(() => {
    if (domainsError) {
      toast.error(domainsError);
    }
  }, [domainsError]);

  // Form setup
  const {
    control,
    register,
    handleSubmit,
    setValue,
    trigger,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(tellUsSchema),
    defaultValues: {
      occupation: "",
      ageGroup: "",
      location: "",
      interests: [],
    },
    mode: "onChange",
  });

  // Handle interests selection
  const handleInterestClick = async (interest) => {
    const updatedInterests = selectedInterests.includes(interest)
      ? selectedInterests.filter((item) => item !== interest)
      : [...selectedInterests, interest];
    setSelectedInterests(updatedInterests);
    setValue("interests", updatedInterests);
    await trigger("interests");
  };

  // Form submission
  const onSubmit = async (data) => {

    try {

       const formattedData = {
        ...data,
        interests: data.interests.join(","), // e.g., "tech interview prep,web development,health care"
      };

      if (role === "USER") {
        await Api.postWithtoken("auth/tellUs", formattedData);

        // try {
        //   const decoded = jwtDecode(token);
        //   if (decoded?.id) localStorage.setItem("UserId", decoded.id);
        //   if (decoded?.role) localStorage.setItem("userRole", decoded.role);
        // } catch (err) {
        //   console.error("Token decode error:", err);
        // }
       localStorage.removeItem("UserId")
       localStorage.removeItem("userRole")
       localStorage.removeItem("UserToken")

        toast.success("Profile updated! please login");
        navigate("/login");
      } else {
        navigate("/expert-verification", { state: { expertData: formattedData } });
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || "Submission failed!");
    }
  };

  // Loading state
  if (!token || isLoadingInterests) {
    return <div>Loading...</div>;
  }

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
                      Tell Us More About You
                    </h3>
                  </div>
                  <div className="auth-card">
                    <div className="auth-card-body">
                      <div className="auth-card-body-inner">
                        <form onSubmit={handleSubmit(onSubmit)}>
                          <div className="form-flex">
                            <div className="form-inner-flex-50">
                              <div className="form-inputs">
                                <label className="form-label">Occupation</label>
                                <Controller
                                  name="occupation"
                                  control={control}
                                  render={({ field }) => (
                                    <Select
                                      {...field}
                                      options={OCCUPATION_OPTIONS}
                                      placeholder="Choose your profession"
                                      value={
                                        OCCUPATION_OPTIONS.find(
                                          (option) =>
                                            option.value === field.value
                                        ) || null
                                      }
                                      onChange={(option) =>
                                        field.onChange(
                                          option ? option.value : ""
                                        )
                                      }
                                    />
                                  )}
                                />
                                {errors.occupation && (
                                  <p style={{ color: "red" }}>
                                    {errors.occupation.message}
                                  </p>
                                )}
                              </div>
                            </div>
                            <div className="form-inner-flex-50">
                              <div className="form-inputs">
                                <label className="form-label">Age Group</label>
                                <Controller
                                  name="ageGroup"
                                  control={control}
                                  render={({ field }) => (
                                    <Select
                                      {...field}
                                      options={AGE_GROUP_OPTIONS}
                                      placeholder="Select your age group"
                                      value={
                                        AGE_GROUP_OPTIONS.find(
                                          (option) =>
                                            option.value === field.value
                                        ) || null
                                      }
                                      onChange={(option) =>
                                        field.onChange(
                                          option ? option.value : ""
                                        )
                                      }
                                    />
                                  )}
                                />
                                {errors.ageGroup && (
                                  <p style={{ color: "red" }}>
                                    {errors.ageGroup.message}
                                  </p>
                                )}
                              </div>
                            </div>
                            <div className="form-inner-flex-100">
                              <div className="form-inputs">
                                <label className="form-label">Location</label>
                                <input
                                  type="text"
                                  className="form-control"
                                  placeholder="Enter your country or city"
                                  {...register("location")}
                                />
                                {errors.location && (
                                  <p style={{ color: "red" }}>
                                    {errors.location.message}
                                  </p>
                                )}
                              </div>
                            </div>
                            <div className="form-inner-flex-100">
                              <label className="form-label">
                                Interests <i>*</i>
                              </label>
                              {domains.length > 0 ? (
                                <div className="interests-list">
                                  <ul>
                                    {domains.map((item) => (
                                      <li key={item.domainTitle}>
                                        <div
                                          className={`interests-field ${
                                            selectedInterests.includes(item.domainTitle)
                                              ? "selected"
                                              : ""
                                          }`}
                                          onClick={() =>
                                            handleInterestClick(item.domainTitle)
                                          }
                                        >
                                          <span>{item.domainTitle}</span>
                                        </div>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              ) : (
                                <p>No interests available.</p>
                              )}
                              {errors.interests && (
                                <p style={{ color: "red" }}>
                                  {errors.interests.message}
                                </p>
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

export default TellUs;