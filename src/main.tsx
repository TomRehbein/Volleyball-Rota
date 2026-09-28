import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import type { Scene } from "./model/types";
import { sceneDuration } from "./engine/positionAt";
import { useTimeline } from "./engine/useTimeline";
import { Court } from "./components/Court/Court";
import { PlaybackControls } from "./components/PlaybackControls/PlaybackControls";

const demoScene: Scene = {
  id: "demo",
  title: "Demo: Aufschlag mit Läufer",
  phase: "serve",
  players: [
    {
      role: "S",
      position: 1,
      start: { x: 80, y: 110 },
      moves: [
        { to: { x: 70, y: 20 }, via: { x: 95, y: 60 }, at: 900, duration: 1400 },
        { to: { x: 60, y: 10 }, at: 1600, duration: 800 },
      ],
    },
    { role: "OH", position: 2, start: { x: 80, y: 15 }, moves: [{ to: { x: 85, y: 55 }, at: 900, duration: 900 }] },
    { role: "MB", position: 3, start: { x: 50, y: 15 }, moves: [] },
    { role: "OPP", position: 4, start: { x: 20, y: 15 }, moves: [{ to: { x: 10, y: 20 }, at: 900, duration: 700 }] },
    { role: "OH", position: 5, start: { x: 20, y: 70 }, moves: [{ to: { x: 20, y: 60 }, at: 900, duration: 700 }] },
    { role: "L", position: 6, start: { x: 50, y: 75 }, moves: [{ to: { x: 50, y: 65 }, at: 900, duration: 700 }] },
  ],
  ball: {
    start: { x: 80, y: 105 },
    moves: [{ to: { x: 40, y: -40 }, via: { x: 60, y: 10 }, at: 400, duration: 1200 }],
  },
};

function App() {
  const timeline = useTimeline(sceneDuration(demoScene), { autoplay: true, resetKey: demoScene.id });
  return (
    <main style={{ padding: "0 1rem" }}>
      <Court scene={demoScene} timeline={timeline} />
      <PlaybackControls timeline={timeline} />
    </main>
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
