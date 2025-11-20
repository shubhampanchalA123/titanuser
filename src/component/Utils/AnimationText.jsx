import React from "react";
import { Typewriter } from "react-simple-typewriter";

const AnimatedText = ({ text,loop=3 }) => (
  <span style={{ color: "#222", fontWeight: 600 }}>
    <Typewriter
      words={[text]}
      loop={3}
      cursor
      cursorStyle="|"
      typeSpeed={80}
      deleteSpeed={50}
      delaySpeed={1000}
    />
  </span>
);

export default AnimatedText;