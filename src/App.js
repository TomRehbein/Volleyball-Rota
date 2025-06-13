import React, { useEffect, useState } from "react";
import "./App.css";
import without from "./data/without.js";
import onlyLib from "./data/only_lib.js";
import ohLibS from "./data/oh-lib-s.js";

import AnimationField from "./components/animationField/AnimationField";

function App() {
  const [availableOptions] = useState([{ title: "ohne" }, { title: "nur Libero" }/*, { title: "5OH 6Lib 1S" }*/]);
  const [selectedOption, setSelectedOption] = useState(availableOptions[0]);
  const [animationData, setAnimationData] = useState(without);

  useEffect(() => {
    switch (selectedOption.title) {
      case "ohne":
        setAnimationData(without)
        break;
      case "nur Libero":
        setAnimationData(onlyLib);
        break;
      case "5OH 6Lib 1S":
        setAnimationData(ohLibS);
        break;
      default:
    }

  }, [selectedOption, selectedOption.title]);

  const handleOptionChange = (event) => {
    const selectedOption = event.target.value;
    const option = availableOptions.find(opt => opt.title === selectedOption);
    setSelectedOption(option);
  }

  return (
    <div className="App">
      <h1 className="App-header">4-2 Rotation mit Zuspiel von der 3</h1>

      <div className="dropdown-container">
        <label htmlFor="option-select" className="dropdown-label">Hinterfeld Spezialisierung auswählen:</label>
        <select
          id="option-select"
          className="dropdown-select"
          value={selectedOption.title}
          onChange={handleOptionChange}
        >
          {availableOptions.map((option, index) => (
            <option key={index} value={option.title}>{option.title}</option>
          ))}
        </select>
      </div>

      <div className="animation-grid">
        <div className="animation-grid-item">
          <h2>S auf 1 - Aufschlag</h2>
          <AnimationField dotsData={animationData[0]} />
        </div>
        <div className="animation-grid-item">
          <h2>S auf 1 - Annahme</h2>
          <AnimationField dotsData={animationData[1]} />
        </div>
        <div className="animation-grid-item">
          <h2>OH auf 1 - Aufschlag</h2>
          <AnimationField dotsData={animationData[2]} />
        </div>
        <div className="animation-grid-item">
          <h2>OH auf 1 - Annahme</h2>
          <AnimationField dotsData={animationData[3]} />
        </div>
        <div className="animation-grid-item">
          <h2>MB auf 1 - Aufschlag</h2>
          <AnimationField dotsData={animationData[4]} />
        </div>
        <div className="animation-grid-item">
          <h2>Lib auf 1 - Annahme</h2>
          <AnimationField dotsData={animationData[5]} />
        </div>
        <div className="animation-grid-item">
          <h2>Volle Rotation</h2>
          <AnimationField dotsData={animationData[6]} />
        </div>
      </div>
    </div>
  );
}

export default App;
