import React, { useRef, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { FaPaperPlane, FaImage, FaTimes } from 'react-icons/fa';
import { setInput, addMessage, addImageMessages, removeSelectedImage, setSelectedImages, toggleChat } from '../../Redux-store/Slices/ChatSlice';

const CustomChatWidget = () => {
  const dispatch = useDispatch();
  const { open, messages, input, selectedImages } = useSelector((state) => state.chatData);
  const bottomRef = useRef(null);
  const fileInputRef = useRef(null);

  const handleSend = () => {
    if (input.trim() === "" && selectedImages.length === 0) return;

    // Add text message if input is not empty
    if (input.trim()) {
      const newMsg = { id: Date.now(), text: input, sender: "user" };
      dispatch(addMessage(newMsg));
      dispatch(setInput(""));
    }

    // Add selected images as messages
    if (selectedImages.length > 0) {
      const imageMessages = selectedImages.map((image) => ({
        id: Date.now() + Math.random(),
        image: image.url,
        sender: "user"
      }));
      dispatch(addImageMessages(imageMessages));
      dispatch(setSelectedImages([]));

      // Auto-reply after image
      setTimeout(() => {
        dispatch(addMessage({
          id: Date.now() + 1,
          text: `Received ${imageMessages.length} image(s)! 📷`,
          sender: "bot"
        }));
      }, 1000);
    }

    // Auto-reply after text
    if (input.trim()) {
      setTimeout(() => {
        dispatch(addMessage({
          id: Date.now() + 1,
          text: "Thanks for your message! 😊",
          sender: "bot"
        }));
      }, 1000);
    }
  };

  const handleImageSelect = (e) => {
    const files = Array.from(e.target.files);
    const newImages = files.map((file) => ({
      id: Date.now() + Math.random(),
      url: URL.createObjectURL(file),
      file
    }));
    dispatch(setSelectedImages([...selectedImages, ...newImages]));
    e.target.value = null; // Reset file input
  };

  const removeImage = (id) => {
    dispatch(removeSelectedImage(id));
  };

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <>
      <button
        onClick={() => dispatch(toggleChat())}
        className="chat-float-btn"
      >
        💬
      </button>

      {open && (
        <div className="chat-box">
          <div className="chat-header">
            <div>
              Chat Support
              <span className="online-status">● Online</span>
            </div>
            <span
              onClick={() => dispatch(toggleChat())}
              className="close-btn"
            >
              ❌
            </span>
          </div>

          <div className="chat-messages">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`message ${msg.sender === "user" ? "message-user" : "message-bot"}`}
              >
                {msg.text && <div>{msg.text}</div>}
                {msg.image && (
                  <img
                    src={msg.image}
                    alt="uploaded"
                    className="message-image"
                  />
                )}
                {msg.sender === "user" && (
                  <span className="message-tick">✔</span>
                )}
              </div>
            ))}
            <div ref={bottomRef} />
          </div>

          <div className="chat-input-container">
            {selectedImages.length > 0 && (
              <div className="image-preview">
                {selectedImages.map((image) => (
                  <div key={image.id} className="image-preview-item">
                    <img src={image.url} alt="preview" />
                    <button
                      onClick={() => removeImage(image.id)}
                      className="image-remove-btn"
                    >
                      <FaTimes />
                    </button>
                  </div>
                ))}
              </div>
            )}

            <div className="chat-input">
              <button
                onClick={() => fileInputRef.current.click()}
                className="icon-btn"
              >
                <FaImage />
              </button>
              <input
                type="file"
                ref={fileInputRef}
                accept="image/*"
                multiple
                style={{ display: "none" }}
                onChange={handleImageSelect}
              />
              <input
                type="text"
                placeholder="Type a message..."
                value={input}
                onChange={(e) => dispatch(setInput(e.target.value))}
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
                className="text-input"
              />
              <button
                onClick={handleSend}
                className="icon-btn"
              >
                <FaPaperPlane />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default CustomChatWidget;