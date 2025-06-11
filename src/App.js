import React, { useState } from 'react';
import './App.css';

import AnimationField from './components/animationField/AnimationField';

function App() {
    const [isRunning, setIsRunning] = useState(false);
    const [Dots, setDots] = useState({
        player1: {},
        player2: {},
        player3: {},
        player4: {},
        player5: {},
        player6: {},
        player7: {},
        ball: {}
    })

    const startAnimation = () => {
        // setDots
        setIsRunning(true);
    };

    const resetAnimation = () => {
        setIsRunning(false);
        setDots({
            player1: {},
            player2: {},
            player3: {},
            player4: {},
            player5: {},
            player6: {},
            player7: {},
            ball: {}
        });
    };

    return (
        <div className="App">
            <h1 className="App-header">4-2 Rotation mit Zuspiel von der 3</h1>

            <div className="animation-container">
                {/* pass down Dots */}
                <AnimationField /> 
            </div>

            <div className="flex gap-3 mb-6">
                <button
                    onClick={startAnimation}
                    className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition-colors"
                >
                    Demo starten
                </button>
                <button
                    onClick={resetAnimation}
                    className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600 transition-colors"
                >
                    Zurücksetzen
                </button>
            </div>

            {/*<div className="bg-gray-100 p-4 rounded-lg">
                <h3 className="font-semibold mb-2">Verwendung:</h3>
                <pre className="text-sm bg-white p-3 rounded border overflow-x-auto">
                    {`<AnimatedPoint 
  name="A"
  color="#ef4444"
  animations={[
    { x: 80, y: 20, startTime: 0, duration: 1500 },
    { x: 80, y: 80, startTime: 2000, duration: 1000 },
    { x: 20, y: 80, startTime: 3500, duration: 1200 }
  ]}
/>`}
                </pre>

                <div className="mt-3 text-sm text-gray-600">
                    <strong>Props:</strong>
                    <ul className="list-disc list-inside mt-1">
                        <li><code>name</code>: Text im Punkt (default: "•")</li>
                        <li><code>color</code>: Hintergrundfarbe (default: "#3b82f6")</li>
                        <li><code>animations</code>: Array von Animationsobjekten</li>
                    </ul>

                    <strong className="block mt-2">Animation Objekt:</strong>
                    <ul className="list-disc list-inside mt-1">
                        <li><code>x</code>: Ziel X-Position (0-100%)</li>
                        <li><code>y</code>: Ziel Y-Position (0-100%)</li>
                        <li><code>startTime</code>: Startzeitpunkt in ms (optional, default: 0)</li>
                        <li><code>duration</code>: Dauer in ms (optional, default: 1000)</li>
                    </ul>
                </div>
            </div>
            */}
        </div>
    );
}

export default App;
