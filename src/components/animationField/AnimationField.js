import React, { useEffect, useState } from "react";
import "./AnimationField.css";

import PlayerDot from "../playerDot/PlayerDot";

const AnimationField = ({ dotsData = {}, width = 650, height = 600 }) => {
  const [dots, setDots] = useState(dotsData);
  const [isRunning, setIsRunning] = useState(false);
  // const [startTime, setStartTime] = useState(null);

  useEffect(() => {
    if (isRunning) return;
    // setStartTime(Date.now());
    setIsRunning(true);
  }, [dots, isRunning]);

  const resetAnimation = () => {
    setIsRunning(false);
    setDots({ ...dots });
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
                key={key}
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
