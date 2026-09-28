import { useCallback, useRef } from "react";
import type { Role, Scene } from "../../model/types";
import { ROLES } from "../../model/roles";
import { positionAt } from "../../engine/positionAt";
import { useFrame, type FrameSource } from "../../engine/useFrame";
import { focusClass } from "./focus";

interface TrailsProps {
  scene: Scene;
  timeline: FrameSource;
  focusRole?: Role;
}

/** Length of the tail; playback runs this long past the last move so every tail shrinks away. */
export const TRAIL_MS = 450;
const TRAIL_STEP_MS = 30;

/** Short fading tail behind moving players, used while the full paths are hidden. */
export const Trails = ({ scene, timeline, focusRole }: TrailsProps) => {
  const refs = useRef<(SVGPolylineElement | null)[]>([]);

  const paint = useCallback(
    (t: number) => {
      scene.players.forEach((player, i) => {
        const trail = refs.current[i];
        if (!trail) return;
        const points: string[] = [];
        for (let s = Math.max(0, t - TRAIL_MS); s <= t; s += TRAIL_STEP_MS) {
          const { x, y } = positionAt(player, s);
          points.push(`${x.toFixed(2)},${y.toFixed(2)}`);
        }
        const { x, y } = positionAt(player, t);
        points.push(`${x.toFixed(2)},${y.toFixed(2)}`);
        trail.setAttribute("points", points.join(" "));
      });
    },
    [scene],
  );
  useFrame(timeline, paint);

  return (
    <g className="court__trails" aria-hidden="true">
      {scene.players.map((player, i) => (
        <polyline
          key={i}
          ref={(el) => {
            refs.current[i] = el;
          }}
          className={focusClass("court__trail", focusRole, player.role)}
          stroke={ROLES[player.role].color}
        />
      ))}
    </g>
  );
};
