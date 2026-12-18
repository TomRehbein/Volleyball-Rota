import { useSyncExternalStore } from "react";
import type { FrameSource } from "../../engine/useFrame";
import { ROLES } from "../../model/roles";
import { courtPositionAt } from "../../model/rules";
import type { Receivers, Role, Scene } from "../../model/types";
import { focusClass } from "./focus";

interface Area {
  points: string;
  x: number;
  y: number;
}

// Illustrative seams in receiver order. Keep the labels clear of the starting positions.
const AREAS: Record<Receivers["length"], readonly Area[]> = {
  3: [
    { points: "0,0 35,0 35,100 0,100", x: 18, y: 51 },
    { points: "35,0 65,0 65,100 35,100", x: 50, y: 51 },
    { points: "65,0 100,0 100,100 65,100", x: 82, y: 51 },
  ],
  4: [
    { points: "0,0 50,0 40,52 0,64", x: 25, y: 25 },
    { points: "0,64 40,52 42,100 0,100", x: 21, y: 90 },
    { points: "50,0 65,0 68,100 42,100 40,52", x: 54, y: 54 },
    { points: "65,0 100,0 100,100 68,100", x: 83, y: 49 },
  ],
  5: [
    { points: "0,0 35,0 32,57 0,64", x: 18, y: 25 },
    { points: "35,0 65,0 68,57 50,72 32,57", x: 50, y: 25 },
    { points: "65,0 100,0 100,64 68,57", x: 82, y: 25 },
    { points: "0,64 32,57 50,72 50,100 0,100", x: 25, y: 91 },
    { points: "50,72 68,57 100,64 100,100 50,100", x: 75, y: 91 },
  ],
};

interface ReceptionOverlayProps {
  scene: Scene;
  timeline: FrameSource;
  focusRole?: Role;
}

export const ReceptionOverlay = ({ scene, timeline, focusRole }: ReceptionOverlayProps) => {
  const getReception = () => {
    const t = timeline.getTime();
    return scene.receptions?.find(({ from, until }) => from <= t && t <= until);
  };
  const reception = useSyncExternalStore(timeline.subscribe, getReception, getReception);
  if (!reception) return null;

  const { receivers, from } = reception;
  return (
    <g className="court__reception">
      {AREAS[receivers.length].map(({ points, x, y }, i) => {
        const position = receivers[i];
        const player = scene.players.find((p) => courtPositionAt(p, from) === position);
        if (!player) return null;
        const { color, label, textColor } = ROLES[player.role];
        return (
          <g key={position} className={focusClass("court__area", focusRole, player.role)} fill={color}>
            <polygon points={points} />
            <g transform={`translate(${x} ${y})`}>
              <rect x={-7} y={-3.5} width={14} height={7} rx={3.5} />
              <text fill={textColor}>{label} {position}</text>
            </g>
          </g>
        );
      })}
    </g>
  );
};
