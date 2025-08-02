import React, { useEffect, useState } from "react";
import "./AnimationField.css";

import AnimatedPlayerDot from "../animatedPlayerDot/AnimatedPlayerDot";

const AnimationField = ({ dotsData = {} }) => {
    const [dots, setDots] = useState(dotsData);
    const [resetKey, setResetKey] = useState(0);

    useEffect(() => {
        setDots(dotsData);
    }, [dotsData]);

    const resetAnimation = () => {
        setDots(dotsData);
        setResetKey((prev) => prev + 1);
    };

    return (
        <div className="animation-field-container">
            <div className="animation-field-full">
                <div className="animation-field">
                    <div className="animation-field-line"></div>
                    <div className="animation-field-dots-container">
                        {Object.entries(dots.data).map(([key, dot]) => (
                            <AnimatedPlayerDot
                                key={`${key}-${resetKey}`}
                                name={dot.name}
                                color={dot.color}
                                textColor={dot.textColor ?? "#ffffff"}
                                animations={dot.keyframes}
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
