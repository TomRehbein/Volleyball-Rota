import { useSyncExternalStore } from "react";
import type { FrameSource } from "../../engine/useFrame";
import { positionAt } from "../../engine/positionAt";
import { ROLES } from "../../model/roles";
import type { CourtPosition, Role, Scene } from "../../model/types";
import { focusClass } from "./focus";

interface Area {
  position: CourtPosition;
  points: string;
}

// The reference drawings use a 300 x 300 court. Extend the baseline to both corners.
const polygon = (...points: [number, number][]) =>
  points.map(([x, y]) => `${x / 3},${y / 3}`).join(" ");

const deepSix = (peak: number): Area => ({
  position: 6, points: polygon([0, 300], [90, 220], [peak, 205], [220, 220], [300, 300]),
});

const MIDDLE: Area[] = [
  { position: 4, points: polygon([0, 0], [150, 0], [150, 110], [0, 123]) },
  { position: 2, points: polygon([150, 0], [300, 0], [300, 123], [150, 110]) },
  { position: 5, points: polygon([0, 123], [150, 110], [150, 205], [90, 220], [0, 300]) },
  deepSix(150),
  { position: 1, points: polygon([150, 110], [300, 123], [300, 300], [220, 220], [150, 205]) },
];

const SHORT_SIX: Area[] = [
  { position: 4, points: "0,0 48,0 42,44 0,53" },
  { position: 6, points: "48,0 100,0 100,44 54,56 42,44" },
  { position: 5, points: "0,53 42,44 54,56 50,100 0,100" },
  { position: 1, points: "54,56 100,44 100,100 50,100" },
];

// Outside attack from our right. Mirror the areas for an attack from our left.
const wingAreas = (front: CourtPosition, mirror: boolean): Area[] => [
  { position: front, points: polygon([0, 0], [300, 0], [300, 65], [185, 130], [0, 105]) },
  { position: mirror ? 1 : 5, points: polygon([0, 105], [185, 130], [185, 205], [90, 220], [0, 300]) },
  deepSix(185),
  { position: mirror ? 5 : 1, points: polygon([185, 130], [300, 65], [300, 300], [220, 220], [185, 205]) },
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
      {areas.map(({ position, points }) => {
        const player = scene.players.find((p) => p.position === position);
        if (!player) return null;
        return (
          <polygon
            key={position}
            className={focusClass("court__area", focusRole, player.role)}
            fill={ROLES[player.role].color}
            points={points}
            transform={mirror ? "translate(100 0) scale(-1 1)" : undefined}
          />
        );
      })}
    </g>
  );
};
