import React, { useState, useMemo, useCallback } from "react";
import Modal from 'react-modal';

Modal.setAppElement('#root');

// ✅ ErrorBoundary unchanged
class ErrorBoundary extends React.Component {
  state = { hasError: false, error: null };

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  render() {
    if (this.state.hasError) {
      return <div className="popup-error">Error loading media.</div>;
    }
    return this.props.children;
  }
}

const MediaPopup = ({ mediaList, mediaTypes, onClose }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const src = `${import.meta.env.VITE_IMAGEURL}${mediaList[currentIndex]}`;
  const type = mediaTypes[currentIndex];

  const renderMedia = useMemo(() => {
    return (
      <div className="media-container">
        {type === 'video' ? (
          <ErrorBoundary>
            <video
              src={src}
              controls
              className="popup-video"
              onError={() => alert('Failed to load video.')}
            />
          </ErrorBoundary>
        ) : type === 'audio' ? (
          <ErrorBoundary>
            <div className="popup-audio-wrapper">
              <audio
                src={src}
                controls
                className="popup-audio"
                onError={() => alert('Failed to load audio.')}
              />
            </div>
          </ErrorBoundary>
        ) : (
          <img
            src={src}
            alt="media"
            className="popup-image"
            onError={(e) => e.target.src = "https://via.placeholder.com/600x400"}
          />
        )}
      </div>
    );
  }, [src, type]);

  const handlePrev = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + mediaList.length) % mediaList.length);
  }, [mediaList.length]);

  const handleNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % mediaList.length);
  }, [mediaList.length]);

  return (
    <Modal
      isOpen={true}
      onRequestClose={onClose}
      className="popup-modal"
      overlayClassName="popup-overlay"
    >
      <div className="popup-content">
        {renderMedia}

        {mediaList.length > 1 && (
          <div className="button-container">
            <button onClick={handlePrev} aria-label="Previous media">Prev</button>
            <button onClick={handleNext} aria-label="Next media">Next</button>
          </div>
        )}

        <button className="close-button" onClick={onClose} aria-label="Close popup">
          Close
        </button>
      </div>
    </Modal>
  );
};

export default MediaPopup;
