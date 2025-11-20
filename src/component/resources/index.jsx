import React, { useState } from "react";
import GuidesTutorials from "./sub-component/GuidesTutorials";
import Templates from "./sub-component/Templates";
import WebinarsEvents from "./sub-component/WebinarsEvents";
import { BlogBannerImage } from "../../assets/images";

const index = () => {
  const [ResourcesActiveTab, setResourcesActiveTab] = useState(0);
  const Resourcestabs = [
    { title: "Guides and Tutorials", content: <GuidesTutorials /> },
    {
      title: "Templates",
      content: <Templates />,
    },
    {
      title: "Webinars and Events",
      content: <WebinarsEvents />,
    },
  ];

  return (
    <>
      <section
        className="blogbanner-section"
        style={{ backgroundImage: `url(${BlogBannerImage})` }}
      >
        <div className="container">
          <div className="banner-heading">
            <h1>Resources Page</h1>
          </div>
        </div>
      </section>
      <section className="resourcces-tabing">
        <div className="container">
          <div className="resourcestabbing-list">
            <ul>
              {Resourcestabs.map((Resourcestab, index) => (
                <li key={index} onClick={() => setResourcesActiveTab(index)}>
                  <div
                    className={`prfl-title ${
                      index == ResourcesActiveTab ? "Resourcesactive" : ""
                    }`}
                  >
                    <span className="tab-title">{Resourcestab.title}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="tab-content">
            {Resourcestabs[ResourcesActiveTab].content}
          </div>
        </div>
      </section>
    </>
  );
};

export default index;
