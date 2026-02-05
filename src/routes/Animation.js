import React, { useEffect, useState } from "react";
import "./Animation.css";
import without from "../data/without.js";
import onlyLib from "../data/only_lib.js";
import ohLibMb from "../data/oh-lib-mb_S2.js";
import fiveOne from "../data/5-1_6Lib.js";

import AnimationField from "../components/animationField/AnimationField.js";

function Animation() {
    const [availableOptions] = useState([
        { title: "4-2 | ohne Spezialisierung | Set von 3" },
        { title: "4-2 | nur Libero auf 6 | Set von 3" },
        { title: "4-2 | (5)A (6)L (1)MB | Set von 2" },
        { title: "5-1 | A1 A2 L in Annahme | (6) Lib | Set von 2" },
    ]);
    const [selectedOption, setSelectedOption] = useState(availableOptions[2]);
    const [animationData, setAnimationData] = useState(without);

    useEffect(() => {
        switch (selectedOption.title) {
            case availableOptions[0].title:
                setAnimationData(without);
                break;
            case availableOptions[1].title:
                setAnimationData(onlyLib);
                break;
            case availableOptions[2].title:
                setAnimationData(ohLibMb);
                break;
            case availableOptions[3].title:
                setAnimationData(fiveOne);
                break;
            default:
        }
    }, [selectedOption, selectedOption.title, availableOptions]);

    const handleOptionChange = (event) => {
        const selectedOption = event.target.value;
        const option = availableOptions.find((opt) => opt.title === selectedOption);
        setSelectedOption(option);
    };

    return (
        <div className="Animation">
            <h1 className="Animation-header">Volleyball Rotation</h1>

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
