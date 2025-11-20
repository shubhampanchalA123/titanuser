import React from "react";
import { ForumBannerSection, ForumListSection } from "./sub-component";
import { useDispatch, useSelector } from "react-redux";
import { fetchDomains } from "../../Redux-store/Slices/AllDomainsSlice";
import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

const index = () => {
  const domainSectionRef = useRef(null); // 👈 Ref to domain list section
  const dispatch = useDispatch();
  const location = useLocation();
  const { domains, loading: isLoadingDomains, error: domainsError } = useSelector((state) => state.domains);
  // Fetch domains from Redux store
  useEffect(() => {
    dispatch(fetchDomains());
  }, [dispatch]);

  const scrollToDomainSection = () => {
    domainSectionRef.current?.scrollIntoView({ behavior: "smooth" });
  };

if(location.state?.scrollTo == "domains"){
   scrollToDomainSection()
}
  return (
    <>
      <ForumBannerSection scrollToDomains={scrollToDomainSection}/>
      <ForumListSection refProp={domainSectionRef} domains={domains} />
    </>
  );
};

export default index;
