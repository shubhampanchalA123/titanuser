import React, { useState, useEffect } from "react";
import Select from "react-select";
import { Link } from "react-router-dom";
import { SvgSearchIcon } from "../../../assets/svg-files/SvgFiles";
import ProfileDropdown from "../../../helper/ProfileDropdown";
import { useDispatch, useSelector } from "react-redux";
import {
  setSearchText,
  setSelectedDomainId,
} from "../../../Redux-store/Slices/SearchSlice";
import { fetchDomains } from "../../../Redux-store/Slices/AllDomainsSlice";

function Header() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [searchText, setSearchTextLocal] = useState("");
  const [debounceTimeout, setDebounceTimeout] = useState(null); // ✅ debounce timeout
  const dispatch = useDispatch();

  const { domains, loading, error } = useSelector((state) => state.domains);

  useEffect(() => {
    const userId = localStorage.getItem("UserId");
    setIsLoggedIn(!!userId);
    dispatch(fetchDomains());
  }, [dispatch]);

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchTextLocal(value);

    // ✅ Debounce logic
    if (debounceTimeout) {
      clearTimeout(debounceTimeout);
    }

    const timeout = setTimeout(() => {
      dispatch(setSearchText(value));
    }, 500); // Delay of 500ms

    setDebounceTimeout(timeout);
  };

  const handleDomainChange = (selectedOption) => {
    console.log("Selected Domain:", selectedOption.value);
    dispatch(setSelectedDomainId(selectedOption?.value));
  };

  const getDomainOptions = () => {
    const allOption = { value: "", label: "All" };

    if (loading) return [{ value: "", label: "Loading..." }];
    if (error || !domains?.length) return [allOption];

    const apiOptions = domains.map((domain) => ({
      value: domain.id,
      label: domain.domainTitle,
    }));

    return [allOption, ...apiOptions];
  };

  return (
    <div className="dashboard-header">
      <div className="main-header">
        <div className="lft-hdr">
          <div className="navmenu-hdr">
            <div
              className="navbar-icon"
              onClick={() => document.body.classList.toggle("open-sidebar")}
            >
              <span></span>
            </div>
          </div>
          <div className="navmenu-searchicon">
            <span>
              <SvgSearchIcon />
            </span>
            <input
              type="text"
              placeholder="Search Topics"
              value={searchText}
              onChange={handleSearchChange}
            />
          </div>
          <div className="navmenu-domain moble-iconflter"></div>
          <div className="navmenu-domain">
            <label htmlFor="mobile-flter">Domain List</label>
            <Select
              id="mobile-flter"
              options={getDomainOptions()}
              placeholder="Select Domain"
              isDisabled={loading}
              onChange={handleDomainChange}
            />
          </div>
        </div>

        <div className="hdr-btn">
          {!isLoggedIn ? (
            <>
              <div className="register-btn">
                <Link to="/sign-up">Register</Link>
              </div>
              <div className="login-btn">
                <Link to="/login" className="btn btn-primary">
                  Login
                </Link>
              </div>
            </>
          ) : (
            <div className="rght-hdr">
              <div className="hdrmr-main">
                <ProfileDropdown />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Header;
