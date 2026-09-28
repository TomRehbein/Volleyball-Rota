import { useCallback, useMemo, useRef } from "react";
import type { Role, Scene } from "../../model/types";
import { ROLES } from "../../model/roles";
import { distanceAlong, preparedMoves, type PreparedMove } from "../../engine/positionAt";
import { pathData, pointAtLength, subPathData, tangentAtLength } from "../../engine/path";
import { useFrame, type FrameSource } from "../../engine/useFrame";
import { arrowHead } from "./geometry";
import { focusClass } from "./focus";

interface PlayerPathsProps {
  scene: Scene;
  timeline: FrameSource;
  focusRole?: Role;
}

interface DrawnMove {
  player: number;
  role: Role;
  move: PreparedMove;
  d: string;
  arrow?: string;
}

interface MoveRefs {
  group: SVGGElement | null;
  ahead: SVGPathElement | null;
  arrow: SVGPolygonElement | null;
}

type Stage = "before" | "active" | "after";

/** In long generated scenes only moves near the current time are drawn, otherwise the court drowns in lines. */
const WINDOW_BEFORE_MS = 2500;
const WINDOW_AFTER_MS = 1200;

const ARROW_SIZE = { move: 1.3, approach: 1.7, cover: 1.2, return: 1.1 } as const;

const drawMoves = (scene: Scene): DrawnMove[] =>
  scene.players.flatMap((player, i) =>
    preparedMoves(player).map((move) => {
      const tangent = tangentAtLength(move.path, move.path.length);
      const tip = pointAtLength(move.path, move.path.length);
      return {
        player: i,
        role: player.role,
        move,
        d: pathData(move.path),
        ...(tangent && { arrow: arrowHead(tip, tangent, ARROW_SIZE[move.kind]) }),
      };
    }),
  );

/**
 * Movement paths as real curves with an arrow head. The part still ahead is drawn strong, the part already run faint,
 * so paused frames read as "from here to there". Line style encodes the kind of move.
 */
export const PlayerPaths = ({ scene, timeline, focusRole }: PlayerPathsProps) => {
  const moves = useMemo(() => drawMoves(scene), [scene]);
  const refs = useRef<MoveRefs[]>([]);
  /** Last painted stage per move, so finished and upcoming paths are only touched when they change. */
  const stages = useMemo(() => new Array<Stage | undefined>(moves.length), [moves]);
  const windowed = scene.phase === "rotation";

  const paint = useCallback(
    (t: number) => {
      moves.forEach(({ move, d }, i) => {
        const ref = refs.current[i];
        if (!ref?.ahead) return;
        if (windowed) {
          const visible = t >= move.at - WINDOW_BEFORE_MS && t <= move.end + WINDOW_AFTER_MS;
          ref.group?.setAttribute("visibility", visible ? "visible" : "hidden");
          if (!visible) return;
        }
        const stage: Stage = t < move.at ? "before" : t < move.end ? "active" : "after";
        if (stage === "active") {
          const from = distanceAlong(move, t);
          ref.ahead.setAttribute("d", subPathData(move.path, from, move.path.length));
          ref.ahead.style.strokeDashoffset = from.toFixed(2);
        } else if (stages[i] !== stage) {
          ref.ahead.setAttribute("d", stage === "before" ? d : "");
          ref.ahead.style.strokeDashoffset = "0";
        }
        if (stages[i] !== stage) ref.arrow?.classList.toggle("court__arrow--done", stage === "after");
        stages[i] = stage;
      });
    },
    [moves, stages, windowed],
  );
  useFrame(timeline, paint);

  return (
    <g className="court__paths" aria-hidden="true">
      {moves.map(({ role, move, d, arrow }, i) => {
        const color = ROLES[role].color;
        const setRef = <K extends keyof MoveRefs>(key: K) => (el: MoveRefs[K]) => {
          refs.current[i] = { ...(refs.current[i] ?? { group: null, ahead: null, arrow: null }), [key]: el };
        };
        return (
          <g
            key={i}
            ref={setRef("group")}
            className={`${focusClass("court__path", focusRole, role)} court__path--${move.kind}`}
            stroke={color}
          >
            <path className="court__path-run" d={d} />
            <path ref={setRef("ahead")} className="court__path-ahead" d={d} />
            {arrow && <polygon ref={setRef("arrow")} className="court__arrow" points={arrow} fill={color} />}
          </g>
        );
      })}
    </g>
  );
};
