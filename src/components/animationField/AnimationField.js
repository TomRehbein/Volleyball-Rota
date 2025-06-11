import React, { useState } from "react";
import "./AnimationField.css";

import PlayerDot from "../playerDot/PlayerDot";

const AnimationField = ({ dotsData = {}, width = 650, height = 600 }) => {
  const [dots, setDots] = useState(dotsData);
  const [resetKey, setResetKey] = useState(0); // Schlüssel zum Forcieren eines Re-renders
  // const [startTime, setStartTime] = useState(null);

  const resetAnimation = () => {
    setDots(dotsData);
    setResetKey((prev) => prev + 1);
  };

  return (
    <div className="animation-field-container">
      <div
        className="animation-field-full"
        style={{
          width: `${width}px`,
          height: `${height}px`,
        }}
      >
        <div
          className="animation-field"
          style={{
            width: `${width - 150}px`,
            height: `${height - 75}px`,
          }}
        >
          <div
            className="animation-field-line"
            style={{
              top: `${height / 3}px`,
            }}
          ></div>
          <div className="animation-field-dots-container">
            {Object.entries(dots).map(([key, dot]) => (
              <PlayerDot
                key={`${key}-${resetKey}`}
                name={dot.name}
                color={dot.color}
                animations={dot.animationPositions}
                defaultPosition={dot.defaultPosition}
              />
            ))}
          </div>
        </div>
      </div>
      <div className="buttons-container">
        <button
          onClick={resetAnimation}
          style={{
            backgroundColor: "#3b82f6",
            color: "#ffffff",
          }}
        >
          {"Zurücksetzen"}
        </button>
      </div>
    </div>
  );
};

export default AnimationField;
