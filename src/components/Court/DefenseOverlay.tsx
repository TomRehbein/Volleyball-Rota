import { useSyncExternalStore } from "react";
import type { FrameSource } from "../../engine/useFrame";
import { positionAt } from "../../engine/positionAt";
import { ROLES } from "../../model/roles";
import type { CourtPosition, Role, Scene } from "../../model/types";
import { focusClass } from "./focus";

interface Area {
  position: CourtPosition;
  points: string;
  x: number;
  y: number;
}

// Long six covers both deep corners and steps farther forward in the middle.
// Floor defenders only. The block at the net has no separate floor assignment.
const MIDDLE: Area[] = [
  { position: 2, points: "0,0 50,0 50,40 0,48", x: 30, y: 23 },
  { position: 4, points: "50,0 100,0 100,48 50,40", x: 70, y: 23 },
  { position: 5, points: "0,48 50,40 50,60 0,80", x: 29, y: 57 },
  { position: 6, points: "0,80 50,60 100,80 100,100 0,100", x: 50, y: 73 },
  { position: 1, points: "50,40 100,48 100,80 50,60", x: 71, y: 57 },
];

const SHORT_SIX: Area[] = [
  { position: 4, points: "0,0 48,0 42,44 0,53", x: 28, y: 22 },
  { position: 6, points: "48,0 100,0 100,44 54,56 42,44", x: 60, y: 19 },
  { position: 5, points: "0,53 42,44 54,56 50,100 0,100", x: 31, y: 64 },
  { position: 1, points: "54,56 100,44 100,100 50,100", x: 71, y: 65 },
];

// Outside attack from our right. Mirror the areas for an attack from our left.
const wingAreas = (front: CourtPosition, mirror: boolean): Area[] => [
  { position: front, points: "0,0 64,0 57,37 0,49", x: 31, y: 23 },
  { position: mirror ? 1 : 5, points: "0,49 57,37 57,60 0,80", x: 31, y: 59 },
  { position: 6, points: "0,80 57,60 100,80 100,100 0,100", x: 55, y: 73 },
  { position: mirror ? 5 : 1, points: "64,0 100,0 100,80 57,60 57,37", x: 84, y: 45 },
];

export const defenseAreas = (scene: Scene) => {
  if (scene.phase !== "defense") return undefined;
  const attack = scene.contacts?.find((c) => c.action === "attack" && c.player === undefined);
  const dig = scene.contacts?.find((c) => c.action === "dig");
  if (!attack || !dig) return undefined;

  // Use the formation at the hit, before anyone runs down a tip or starts the counter.
  const six = scene.players.find((p) => p.position === 6);
  if (six && positionAt(six, attack.at).y < 50) return { areas: SHORT_SIX, mirror: false, until: dig.at };
  const offBlockers = scene.players.filter((p) =>
    (p.position === 2 || p.position === 4) && positionAt(p, attack.at).y > 10,
  );
  if (offBlockers.length === 2) return { areas: MIDDLE, mirror: false, until: dig.at };
  const front = offBlockers[0]?.position;
  if (!front) return undefined;
  const mirror = attack.point.x < 50;
  return { areas: wingAreas(front, mirror), mirror, until: dig.at };
};

interface DefenseOverlayProps {
  scene: Scene;
  timeline: FrameSource;
  focusRole?: Role;
}

export const DefenseOverlay = ({ scene, timeline, focusRole }: DefenseOverlayProps) => {
  const defense = defenseAreas(scene);
  const isVisible = () => !!defense && timeline.getTime() <= defense.until;
  const visible = useSyncExternalStore(timeline.subscribe, isVisible, isVisible);
  if (!visible || !defense) return null;
  const { areas, mirror } = defense;
  return (
    <g className="court__defense">
      {areas.map(({ position, points, x, y }) => {
        const player = scene.players.find((p) => p.position === position);
        if (!player) return null;
        const { color, label, textColor } = ROLES[player.role];
        return (
          <g key={position} className={focusClass("court__area", focusRole, player.role)} fill={color}>
            <polygon points={points} transform={mirror ? "translate(100 0) scale(-1 1)" : undefined} />
            <g transform={`translate(${mirror ? 100 - x : x} ${y})`}>
              <rect x={-7} y={-3.5} width={14} height={7} rx={3.5} />
              <text fill={textColor}>{label} {position}</text>
            </g>
          </g>
        );
      })}
    </g>
  );
};
