import { useEffect, useMemo, useRef } from "react";
import type { PlayerTrack, Point, Role, Scene, Track } from "../../model/types";
import { ROLES } from "../../model/roles";
import { positionAt, trackDuration } from "../../engine/positionAt";
import { ballAt } from "../../engine/ball";
import type { Timeline } from "../../engine/useTimeline";
import "./Court.css";

const VIEW_BOX = { x: -8, y: -3, width: 116, height: 121 };
const PLAYER_RADIUS = 6;
const BALL_RADIUS = 3;
const PATH_STEP_MS = 50;

interface CourtProps {
  scene: Scene;
  timeline: Pick<Timeline, "getTime" | "subscribe">;
  /** Highlights this role (token + path) and dims everyone else. */
  focusRole?: Role;
  /** Draws each player's movement path as a dashed line. */
  showPaths?: boolean;
}

const translate = ({ x, y }: Point): string => `translate(${x} ${y})`;

const playerLabel = ({ role, position }: PlayerTrack): string =>
  position === undefined ? ROLES[role].label : `${position} ${ROLES[role].label}`;

/** Samples the whole track into SVG polyline points; undefined for players that never move. */
const pathPoints = (track: Track): string | undefined => {
  if (track.moves.length === 0) return undefined;
  const end = trackDuration(track);
  const points: string[] = [];
  for (let t = 0; t < end + PATH_STEP_MS; t += PATH_STEP_MS) {
    const { x, y } = positionAt(track, Math.min(t, end));
    points.push(`${x},${y}`);
  }
  return points.join(" ");
};

const focusClass = (base: string, focusRole: Role | undefined, role: Role): string =>
  focusRole === undefined ? base : `${base} ${base}--${focusRole === role ? "focused" : "dimmed"}`;

export const Court = ({ scene, timeline, focusRole, showPaths = false }: CourtProps) => {
  const tokenRefs = useRef<(SVGGElement | null)[]>([]);
  const { getTime, subscribe } = timeline;
  const ballIndex = scene.players.length;
  const paths = useMemo(() => (showPaths ? scene.players.map(pathPoints) : []), [scene, showPaths]);

  useEffect(() => {
    const apply = (t: number): void => {
      scene.players.forEach((track, i) => {
        tokenRefs.current[i]?.setAttribute("transform", translate(positionAt(track, t)));
      });
      const ball = tokenRefs.current[ballIndex];
      const state = scene.contacts && ballAt(scene.contacts, t);
      ball?.setAttribute("visibility", state ? "visible" : "hidden");
      if (state) ball?.setAttribute("transform", translate({ x: state.ground.x, y: state.ground.y - state.height * 2.5 }));
    };
    apply(getTime());
    return subscribe(apply);
  }, [scene, getTime, subscribe, ballIndex]);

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

      {scene.players.map((player, i) => {
        const points = paths[i];
        return (
          points && (
            <polyline
              key={i}
              className={focusClass("court__path", focusRole, player.role)}
              points={points}
              stroke={ROLES[player.role].color}
            />
          )
        );
      })}

      {scene.players.map((player, i) => (
        <g
          key={i}
          ref={(el) => {
            tokenRefs.current[i] = el;
          }}
          className={focusClass("court__token", focusRole, player.role)}
          transform={translate(positionAt(player, 0))}
        >
          <circle r={PLAYER_RADIUS} fill={ROLES[player.role].color} />
          <text fill={ROLES[player.role].textColor}>{playerLabel(player)}</text>
        </g>
      ))}

      {scene.contacts && (
        <g
          ref={(el) => {
            tokenRefs.current[ballIndex] = el;
          }}
          className="court__token"
          visibility="hidden"
        >
          <circle className="court__ball" r={BALL_RADIUS} />
        </g>
      )}
    </svg>
  );
};
