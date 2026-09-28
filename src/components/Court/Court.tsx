import { useEffect, useRef } from "react";
import type { PlayerTrack, Point, Scene, Track } from "../../model/types";
import { ROLES } from "../../model/roles";
import { positionAt } from "../../engine/positionAt";
import type { Timeline } from "../../engine/useTimeline";
import "./Court.css";

const VIEW_BOX = { x: -15, y: -3, width: 130, height: 121 };
const PLAYER_RADIUS = 5;
const BALL_RADIUS = 3;

interface CourtProps {
  scene: Scene;
  timeline: Pick<Timeline, "getTime" | "subscribe">;
}

const translate = ({ x, y }: Point): string => `translate(${x} ${y})`;

const playerLabel = ({ role, position }: PlayerTrack): string =>
  position === undefined ? ROLES[role].label : `${position} ${ROLES[role].label}`;

export const Court = ({ scene, timeline }: CourtProps) => {
  const tokenRefs = useRef<(SVGGElement | null)[]>([]);
  const { getTime, subscribe } = timeline;

  useEffect(() => {
    const tracks: readonly Track[] = scene.ball ? [...scene.players, scene.ball] : scene.players;
    const apply = (t: number): void => {
      tracks.forEach((track, i) => {
        tokenRefs.current[i]?.setAttribute("transform", translate(positionAt(track, t)));
      });
    };
    apply(getTime());
    return subscribe(apply);
  }, [scene, getTime, subscribe]);

  const ballIndex = scene.players.length;

  return (
    <svg
      className="court"
      viewBox={`${VIEW_BOX.x} ${VIEW_BOX.y} ${VIEW_BOX.width} ${VIEW_BOX.height}`}
      role="img"
      aria-label={scene.title}
    >
      <rect className="court__free-zone" x={VIEW_BOX.x} y={VIEW_BOX.y} width={VIEW_BOX.width} height={VIEW_BOX.height} />
      <rect className="court__field" x={0} y={0} width={100} height={100} />
      <line className="court__attack-line" x1={0} y1={100 / 3} x2={100} y2={100 / 3} />
      <line className="court__net" x1={-4} y1={0} x2={104} y2={0} />

      {scene.players.map((player, i) => (
        <g
          key={i}
          ref={(el) => {
            tokenRefs.current[i] = el;
          }}
          className="court__token"
          transform={translate(positionAt(player, 0))}
        >
          <circle r={PLAYER_RADIUS} fill={ROLES[player.role].color} />
          <text fill={ROLES[player.role].textColor}>{playerLabel(player)}</text>
        </g>
      ))}

      {scene.ball && (
        <g
          ref={(el) => {
            tokenRefs.current[ballIndex] = el;
          }}
          className="court__token"
          transform={translate(positionAt(scene.ball, 0))}
        >
          <circle className="court__ball" r={BALL_RADIUS} />
        </g>
      )}
    </svg>
  );
};
