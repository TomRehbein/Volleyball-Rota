import { useMemo, useState } from "react";
import type { GameSystem, Point, Scene } from "../../model/types";
import { ROLES } from "../../model/roles";
import { sceneDuration } from "../../engine/positionAt";
import { useTimeline } from "../../engine/useTimeline";
import { Court } from "../Court/Court";
import { ATTACKS, blockScene, formationKey, preset, validFormation, type Attack } from "./formations";

interface Props {
  system: GameSystem;
  scene: Scene;
  zones: boolean;
  time: number;
}

export function BlockDefense({ system, scene, zones, time }: Props) {
  const rotations = system.scenes.filter((s) => s.phase === "serve" || s.phase === "receive");
  const chapter = scene.chapters?.findLast((c) => c.at <= time && c.label !== "Rotation");
  const current = rotations.find((s) => s === scene || s.title === chapter?.label);
  const [rotation, setRotation] = useState(current ?? rotations[0]!);
  const [attack, setAttack] = useState<Attack>(
    scene.id === "abwehr-mitte" ? "Mitte" : scene.id === "abwehr-diagonal" ? "Diagonal" : "Außen",
  );
  const storageKey = formationKey(system, rotation, attack);
  return (
    <>
      <select aria-label="Rotation" value={rotation.id}
        onChange={(e) => setRotation(rotations[e.target.selectedIndex]!)}>
        {rotations.map((s) => <option key={s.id} value={s.id}>{s.title}</option>)}
      </select>
      <div className="tools-row" role="group" aria-label="Gegnerischer Angriff">
        <span>Gegen</span>
        {(Object.keys(ATTACKS) as Attack[]).map((side) => (
          <button key={side} aria-pressed={attack === side} onClick={() => setAttack(side)}>{side}</button>
        ))}
      </div>
      <Board key={storageKey} storageKey={storageKey} rotation={rotation} attack={attack} zones={zones} />
    </>
  );
}

function loadPoints(key: string) {
  try {
    const points: unknown = JSON.parse(localStorage.getItem(key) ?? "null");
    if (validFormation(points)) return points;
  } catch {
    // Invalid or unavailable storage falls back to the preset.
  }
}

interface BoardProps {
  storageKey: string;
  rotation: Scene;
  attack: Attack;
  zones: boolean;
}

const arrows: Record<string, Point> = {
  ArrowLeft: { x: -1, y: 0 }, ArrowRight: { x: 1, y: 0 },
  ArrowUp: { x: 0, y: -1 }, ArrowDown: { x: 0, y: 1 },
};

function Board({ storageKey, rotation, attack, zones }: BoardProps) {
  const [saved, setSaved] = useState(() => loadPoints(storageKey));
  const [points, setPoints] = useState(() => saved ?? preset(rotation, attack));
  const [error, setError] = useState(false);
  const scene = useMemo(() => blockScene(rotation, attack, points), [rotation, attack, points]);
  const duration = sceneDuration(scene);
  const timeline = useTimeline(duration);
  // Between replays the board shows the editable formation at the instant of attack.
  const still = useMemo(() => ({ getTime: () => duration, subscribe: () => () => {} }), [duration]);

  function save(next: Point[] | undefined) {
    try {
      if (next) localStorage.setItem(storageKey, JSON.stringify(next));
      else localStorage.removeItem(storageKey);
      setSaved(next);
      setPoints(next ?? preset(rotation, attack));
      setError(false);
    } catch {
      setError(true);
    }
  }

  function move(index: number, x: number, y: number) {
    const clamp = (n: number) => Math.round(Math.max(0, Math.min(100, n)));
    const next = points.map((p, i) => i === index ? { x: clamp(x), y: clamp(y) } : p);
    if (validFormation(next)) setPoints(next);
  }

  return (
    <>
      <Court scene={scene} timeline={timeline.playing ? timeline : still} showPaths showZones={zones}>
        {!timeline.playing && points.map(({ x, y }, i) => {
          const player = rotation.players[i]!;
          return (
            <circle key={i} cx={x} cy={y} r={5.5} className="tools-handle" tabIndex={0}
              aria-label={ROLES[player.role].name + " " + player.position + ", mit Pfeiltasten verschieben"}
              onKeyDown={(e) => {
                const delta = arrows[e.key];
                if (!delta) return;
                e.preventDefault();
                move(i, x + delta.x, y + delta.y);
              }}
              onPointerDown={(e) => {
                if (e.isPrimary) e.currentTarget.setPointerCapture(e.pointerId);
              }}
              onPointerMove={(e) => {
                if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
                const matrix = e.currentTarget.getScreenCTM();
                if (!matrix) return;
                const point = new DOMPoint(e.clientX, e.clientY).matrixTransform(matrix.inverse());
                move(i, point.x, point.y);
              }}
            />
          );
        })}
      </Court>
      <p>Spieler ziehen oder mit den Pfeiltasten verschieben. Speichern gilt auf diesem Gerät für diese Aufstellung und Angriffsseite.</p>
      <div className="tools-row">
        <button onClick={timeline.playing ? timeline.pause : timeline.restart}>
          {timeline.playing ? "Zur Endposition" : "▶ Laufwege"}
        </button>
        <button onClick={() => save(points)} disabled={timeline.playing || saved === points}>
          {saved === points ? "Gespeichert" : "Speichern"}
        </button>
        <button onClick={() => save(undefined)} disabled={timeline.playing}>Standard</button>
      </div>
      {error && <p role="alert">Speichern fehlgeschlagen. Prüfe den Browserspeicher.</p>}
    </>
  );
}
