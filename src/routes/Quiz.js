import React, { useEffect, useState } from "react";
import "./Quiz.css";
import fourTwoQuizData from "../data/quiz/4-2.js";
import fiveOneQuizData from "../data/quiz/5-1.js";

function Quiz() {
    const [availableQuizData] = useState([
        { title: "4-2", quizData: fourTwoQuizData },
        { title: "5-1", quizData: fiveOneQuizData },
    ]);
    const [selectedQuizData, setSelectedQuizData] = useState(availableQuizData[0]);
    const [activeQuiz, setActiveQuiz] = useState(selectedQuizData.quizData.data.quiz[0] || {})
    const [selectedAnswer, setSelectedAnser] = useState(null);

    useEffect(() => {
        // TODO: Maybe randomize?
        setActiveQuiz(selectedQuizData.quizData.data.quiz[0] || {})
    }, [availableQuizData, selectedQuizData]);

    useEffect(() => {
        selectedAnswer(null);
    }, [activeQuiz]);

    const handleOptionChange = (event) => {
        const selectedOption = event.target.value;
        const option = availableOptions.find((opt) => opt.title === selectedOption);
        setSelectedOption(option);
    };

    return (
        <div className="Quiz">
            <h1 className="Quiz-header">Volleyball Rotation</h1>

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

export default Quiz;
