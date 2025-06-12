import React, { useState } from "react";
import "./App.css";

import AnimationField from "./components/animationField/AnimationField";

function App() {
  const [rota1Serve] = useState({
    player1: {
      name: "1 S",
      color: "green",
      defaultPosition: { x: 80, y: 110 },
      animationPositions: [
        { x: 80, y: 70, startTime: 1500, duration: 500 },
      ],
    },
    player2: {
      name: "2 OH",
      color: "blue",
      defaultPosition: { x: 60, y: 5 },
      animationPositions: [
        { x: 80, y: 5, startTime: 1000, duration: 1000 },
      ],
    },
    player3: {
      name: "3 MB",
      color: "red",
      defaultPosition: { x: 50, y: 15 },
      animationPositions: [
        { x: 20, y: 5, startTime: 1000, duration: 1000 },
      ],
    },
    player4: {
      name: "4 S",
      color: "green",
      defaultPosition: { x: 45, y: 5 },
      animationPositions: [
        { x: 50, y: 5, startTime: 1000, duration: 1000 },
      ],
    },
    player5: {
      name: "5 OH",
      color: "blue",
      defaultPosition: { x: 20, y: 70 },
      animationPositions: [
      ],
    },
    player6: {
      name: "6 Lib",
      color: "orange",
      defaultPosition: { x: 50, y: 75 },
      animationPositions: [
      ],
    },
    ball: {
      name: "",
      color: "white",
      defaultPosition: { x: 80, y: 105 },
      animationPositions: [
        { x: 50, y: -50, startTime: 1000, duration: 1000 },
      ],
    },
  });
  const [rota1Recive] = useState({
    player1: {
      name: "1 S",
      color: "green",
      defaultPosition: { x: 80, y: 75 },
      animationPositions: [
        { x: 80, y: 70, startTime: 1000, duration: 500 },
        { x: 55, y: 80, startTime: 3200, duration: 800 },
        { x: 80, y: 70, startTime: 4200, duration: 800 },
      ],
    },
    player2: {
      name: "2 OH",
      color: "blue",
      defaultPosition: { x: 95, y: 33 },
      animationPositions: [
        { x: 95, y: 40, startTime: 1000, duration: 1000 },
        { x: 90, y: 5, startTime: 3000, duration: 1000 },
        { x: 75, y: 20, startTime: 3500, duration: 600 },
        { x: 80, y: 5, startTime: 4200, duration: 800 },
      ],
    },
    player3: {
      name: "3 MB",
      color: "red",
      defaultPosition: { x: 8, y: 33 },
      animationPositions: [
        { x: 5, y: 40, startTime: 1000, duration: 1000 },
        { x: 10, y: 10, startTime: 3000, duration: 1000 },
        { x: 20, y: 5, startTime: 4200, duration: 800 },
      ],
    },
    player4: {
      name: "4 S",
      color: "green",
      defaultPosition: { x: 5, y: 10 },
      animationPositions: [
        { x: 65, y: 15, startTime: 1000, duration: 1000 },
        { x: 40, y: 10, startTime: 3200, duration: 800 },
        { x: 50, y: 5, startTime: 4200, duration: 800 },
      ],
    },
    player5: {
      name: "5 OH",
      color: "blue",
      defaultPosition: { x: 20, y: 75 },
      animationPositions: [
        { x: 20, y: 70, startTime: 1000, duration: 500 },
        { x: 10, y: 40, startTime: 3200, duration: 800 },
        { x: 20, y: 70, startTime: 4200, duration: 800 },
      ],
    },
    player6: {
      name: "6 Lib",
      color: "orange",
      defaultPosition: { x: 50, y: 80 },
      animationPositions: [
        { x: 50, y: 75, startTime: 1000, duration: 500 },
        { x: 50, y: 55, startTime: 2500, duration: 500 },
        { x: 35, y: 35, startTime: 3200, duration: 800 },
        { x: 50, y: 75, startTime: 4200, duration: 800 },
      ],
    },
    ball: {
      name: "",
      color: "white",
      defaultPosition: { x: 50, y: -20 },
      animationPositions: [
        { x: 50, y: 70, startTime: 1000, duration: 1000 },
        { x: 60, y: 15, startTime: 2000, duration: 1000 },
        { x: 10, y: 5, startTime: 3000, duration: 1000 },
        { x: 10, y: -100, startTime: 4000, duration: 1000 },
      ],
    },
  });
  const [rota2Serve] = useState({
    player1: {
      name: "1 OH",
      color: "blue",
      defaultPosition: { x: 80, y: 110 },
      animationPositions: [
        { x: 80, y: 70, startTime: 1500, duration: 500 },
      ],
    },
    player2: {
      name: "2 MB",
      color: "red",
      defaultPosition: { x: 60, y: 10 },
      animationPositions: [
        { x: 80, y: 5, startTime: 1000, duration: 1000 },
      ],
    },
    player3: {
      name: "3 S",
      color: "green",
      defaultPosition: { x: 50, y: 5 },
      animationPositions: [
        { x: 50, y: 5, startTime: 1000, duration: 1000 },
      ],
    },
    player4: {
      name: "4 OH",
      color: "blue",
      defaultPosition: { x: 40, y: 10 },
      animationPositions: [
        { x: 20, y: 5, startTime: 1000, duration: 1000 },
      ],
    },
    player5: {
      name: "5 Lib",
      color: "orange",
      defaultPosition: { x: 20, y: 75 },
      animationPositions: [
        { x: 20, y: 70, startTime: 1000, duration: 500 },
      ],
    },
    player6: {
      name: "6 S",
      color: "green",
      defaultPosition: { x: 50, y: 80 },
      animationPositions: [
        { x: 50, y: 75, startTime: 1000, duration: 500 },
      ],
    },
    ball: {
      name: "",
      color: "white",
      defaultPosition: { x: 80, y: 105 },
      animationPositions: [
        { x: 50, y: -50, startTime: 1000, duration: 1000 },
      ],
    },
  });
  const [rota2Recive] = useState({
    player1: {
      name: "1 OH",
      color: "blue",
      defaultPosition: { x: 80, y: 75 },
      animationPositions: [
        { x: 80, y: 70, startTime: 1000, duration: 500 },
        { x: 55, y: 80, startTime: 3200, duration: 800 },
        { x: 80, y: 70, startTime: 4200, duration: 800 },
      ],
    },
    player2: {
      name: "2 MB",
      color: "red",
      defaultPosition: { x: 95, y: 33 },
      animationPositions: [
        { x: 95, y: 40, startTime: 1000, duration: 1000 },
        { x: 90, y: 5, startTime: 3000, duration: 1000 },
        { x: 75, y: 20, startTime: 3500, duration: 600 },
        { x: 80, y: 5, startTime: 4200, duration: 800 },
      ],
    },
    player3: {
      name: "3 S",
      color: "green",
      defaultPosition: { x: 65, y: 15 },
      animationPositions: [
        // { x: 65, y: 15, startTime: 500, duration: 1000 },
        { x: 40, y: 10, startTime: 3200, duration: 800 },
        { x: 50, y: 5, startTime: 4200, duration: 800 },

      ],
    },
    player4: {
      name: "4 OH",
      color: "blue",
      defaultPosition: { x: 5, y: 33 },
      animationPositions: [
        { x: 5, y: 40, startTime: 1000, duration: 1000 },
        { x: 10, y: 10, startTime: 3000, duration: 1000 },
        { x: 20, y: 5, startTime: 4200, duration: 800 },
      ],
    },
    player5: {
      name: "5 Lib",
      color: "orange",
      defaultPosition: { x: 20, y: 75 },
      animationPositions: [
        { x: 20, y: 70, startTime: 1000, duration: 500 },
        { x: 10, y: 40, startTime: 3200, duration: 800 },
        { x: 20, y: 70, startTime: 4200, duration: 800 },
      ],
    },
    player6: {
      name: "6 S",
      color: "green",
      defaultPosition: { x: 50, y: 80 },
      animationPositions: [
        { x: 50, y: 75, startTime: 1000, duration: 500 },
        { x: 50, y: 55, startTime: 2500, duration: 500 },
        { x: 35, y: 35, startTime: 3200, duration: 800 },
        { x: 50, y: 75, startTime: 4200, duration: 800 },
      ],
    },
    ball: {
      name: "",
      color: "white",
      defaultPosition: { x: 50, y: -20 },
      animationPositions: [
        { x: 50, y: 70, startTime: 1000, duration: 1000 },
        { x: 60, y: 15, startTime: 2000, duration: 1000 },
        { x: 10, y: 5, startTime: 3000, duration: 1000 },
        { x: 10, y: -100, startTime: 4000, duration: 1000 },
      ],
    },
  });
  const [rota3Serve] = useState({
    player1: {
      name: "1 MB",
      color: "red",
      defaultPosition: { x: 80, y: 110 },
      animationPositions: [
        { x: 80, y: 70, startTime: 1500, duration: 500 },
      ],
    },
    player2: {
      name: "2 S",
      color: "green",
      defaultPosition: { x: 55, y: 5 },
      animationPositions: [
        { x: 50, y: 5, startTime: 1000, duration: 1000 },
      ],
    },
    player3: {
      name: "3 OH",
      color: "blue",
      defaultPosition: { x: 50, y: 15 },
      animationPositions: [
        { x: 80, y: 5, startTime: 1000, duration: 1000 },
      ],
    },
    player4: {
      name: "4 MB",
      color: "red",
      defaultPosition: { x: 40, y: 5 },
      animationPositions: [
        { x: 20, y: 5, startTime: 1000, duration: 1000 },
      ],
    },
    player5: {
      name: "5 S",
      color: "green",
      defaultPosition: { x: 20, y: 75 },
      animationPositions: [
        { x: 20, y: 70, startTime: 1000, duration: 500 },
      ],
    },
    player6: {
      name: "6 OH",
      color: "blue",
      defaultPosition: { x: 50, y: 80 },
      animationPositions: [
        { x: 50, y: 75, startTime: 1000, duration: 500 },
      ],
    },
    ball: {
      name: "",
      color: "white",
      defaultPosition: { x: 80, y: 105 },
      animationPositions: [
        { x: 50, y: -50, startTime: 1000, duration: 1000 },
      ],
    },
  });
  const [rota3Recive] = useState({
    player1: {
      name: "1 Lib",
      color: "orange",
      defaultPosition: { x: 80, y: 75 },
      animationPositions: [
        { x: 80, y: 70, startTime: 1000, duration: 500 },
        { x: 55, y: 80, startTime: 3200, duration: 800 },
        { x: 80, y: 70, startTime: 4200, duration: 800 },
      ],
    },
    player2: {
      name: "2 S",
      color: "green",
      defaultPosition: { x: 95, y: 10 },
      animationPositions: [
        { x: 65, y: 15, startTime: 1000, duration: 1000 },
        { x: 40, y: 10, startTime: 3200, duration: 800 },
        { x: 50, y: 5, startTime: 4200, duration: 800 },
      ],
    },
    player3: {
      name: "3 OH",
      color: "blue",
      defaultPosition: { x: 90, y: 33 },
      animationPositions: [
        { x: 95, y: 40, startTime: 1000, duration: 1000 },
        { x: 90, y: 5, startTime: 3000, duration: 1000 },
        { x: 75, y: 20, startTime: 3500, duration: 600 },
        { x: 80, y: 5, startTime: 4200, duration: 800 },

      ],
    },
    player4: {
      name: "4 MB",
      color: "red",
      defaultPosition: { x: 5, y: 33 },
      animationPositions: [
        { x: 5, y: 40, startTime: 1000, duration: 1000 },
        { x: 10, y: 10, startTime: 3000, duration: 1000 },
        { x: 20, y: 5, startTime: 4200, duration: 800 },
      ],
    },
    player5: {
      name: "5 S",
      color: "green",
      defaultPosition: { x: 20, y: 75 },
      animationPositions: [
        { x: 20, y: 70, startTime: 1000, duration: 500 },
        { x: 10, y: 40, startTime: 3200, duration: 800 },
        { x: 20, y: 70, startTime: 4200, duration: 800 },
      ],
    },
    player6: {
      name: "6 OH",
      color: "blue",
      defaultPosition: { x: 50, y: 80 },
      animationPositions: [
        { x: 50, y: 75, startTime: 1000, duration: 500 },
        { x: 50, y: 55, startTime: 2500, duration: 500 },
        { x: 35, y: 35, startTime: 3200, duration: 800 },
        { x: 50, y: 75, startTime: 4200, duration: 800 },
      ],
    },
    ball: {
      name: "",
      color: "white",
      defaultPosition: { x: 50, y: -20 },
      animationPositions: [
        { x: 50, y: 70, startTime: 1000, duration: 1000 },
        { x: 60, y: 15, startTime: 2000, duration: 1000 },
        { x: 10, y: 5, startTime: 3000, duration: 1000 },
        { x: 10, y: -100, startTime: 4000, duration: 1000 },
      ],
    },
  });

  return (
    <div className="App">
      <h1 className="App-header">4-2 Rotation mit Zuspiel von der 3</h1>
      <div className="animation-grid">
        <div className="animation-grid-item">
          <h2>S auf 1 - Aufschlag</h2>
          <AnimationField dotsData={rota1Serve} />
        </div>
        <div className="animation-grid-item">
          <h2>S auf 1 - Annahme</h2>
          <AnimationField dotsData={rota1Recive} />
        </div>
        <div className="animation-grid-item">
          <h2>OH auf 1 - Aufschlag</h2>
          <AnimationField dotsData={rota2Serve} />
        </div>
        <div className="animation-grid-item">
          <h2>OH auf 1 - Annahme</h2>
          <AnimationField dotsData={rota2Recive} />
        </div>
        <div className="animation-grid-item">
          <h2>MB auf 1 - Aufschlag</h2>
          <AnimationField dotsData={rota3Serve} />
        </div>
        <div className="animation-grid-item">
          <h2>Lib auf 1 - Annahme</h2>
          <AnimationField dotsData={rota3Recive} />
        </div>
      </div>
    </div>
  );
}

export default App;
