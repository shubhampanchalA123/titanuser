import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchAboutVideos } from "../../../Redux-store/Slices/AboutPageEditSlice";

const IMAGE_BASE_URL = import.meta.env.VITE_IMAGEURL;

const HowItWorks = () => {
  const dispatch = useDispatch();

  const { videos, loading } = useSelector((state) => state.aboutPageEdit);

  useEffect(() => {
    dispatch(fetchAboutVideos());
  }, [dispatch]);

  const videoSrc =
    videos?.length > 0 ? `${IMAGE_BASE_URL}${videos[0].video}` : null;

  return (
    <section className="work-section">
      <div className="container">
        <div className="top-heading">
          <h5>HOW IT WORKS</h5>
          <h3>
            Unlock the potential of your ideas with our step-by-step process.
          </h3>
        </div>

        <div className="work-video">
          {videoSrc && !loading ? (
            <video
              src={videoSrc}
              autoPlay
              loop
              muted
              playsInline
              controls={false}
              className="howitworks-video"
            />
          ) : (
            <p>Loading video...</p>
          )}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
