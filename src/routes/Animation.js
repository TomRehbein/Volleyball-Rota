import React, { useEffect, useState } from "react";
import "./Animation.css";
import without from "../data/without.js";
import onlyLib from "../data/only_lib.js";
import ohLibS from "../data/oh-lib-s_S2.js";

import AnimationField from "../components/animationField/AnimationField.js";

function Animation() {
  const [availableOptions] = useState([
    { title: "ohne Spezialisierung - Set von 3" },
    { title: "nur Libero auf 6 - Set von 3" },
    { title: "5OH 6Lib 1S - Set von 2" },
  ]);
  const [selectedOption, setSelectedOption] = useState(availableOptions[0]);
  const [animationData, setAnimationData] = useState(without);

  useEffect(() => {
    switch (selectedOption.title) {
      case "ohne Spezialisierung - Set von 3":
        setAnimationData(without);
        break;
      case "nur Libero auf 6 - Set von 3":
        setAnimationData(onlyLib);
        break;
      case "5OH 6Lib 1S - Set von 2":
        setAnimationData(ohLibS);
        break;
      default:
    }
  }, [selectedOption, selectedOption.title]);

  const handleOptionChange = (event) => {
    const selectedOption = event.target.value;
    const option = availableOptions.find((opt) => opt.title === selectedOption);
    setSelectedOption(option);
  };

  return (
    <div className="Animation">
      <h1 className="Animation-header">4-2 Rotation</h1>

      <div className="dropdown-container">
        <label htmlFor="option-select" className="dropdown-label">
          Hinterfeld Spezialisierung auswählen:
        </label>
        <select
          id="option-select"
          className="dropdown-select"
          value={selectedOption.title}
          onChange={handleOptionChange}
        >
          {availableOptions.map((option, index) => (
            <option key={index} value={option.title}>
              {option.title}
            </option>
          ))}
        </select>
      </div>

      <div className="animation-grid">
        {animationData.map((data, idx) => (
          <div className="animation-grid-item" key={idx}>
            <h2>{data?.meta?.title ?? "Title"}</h2>
            <AnimationField dotsData={data} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default Animation;
