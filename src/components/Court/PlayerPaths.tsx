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

type Stage = "hidden" | "upcoming" | "active";

/** A path appears this long before its move starts and disappears once the move is done. */
const LOOKAHEAD_MS = 1500;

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
 * Movement paths as curves with an arrow head, only for moves that are about to start or running – the part already
 * run disappears. Keeps the court readable; line style encodes the kind of move.
 */
export const PlayerPaths = ({ scene, timeline, focusRole }: PlayerPathsProps) => {
  const moves = useMemo(() => drawMoves(scene), [scene]);
  const refs = useRef<MoveRefs[]>([]);
  /**
   * Last painted stage per move, so finished and upcoming paths are only touched when they change.
   * Reset on focusRole: its re-render rewrites the class attribute and drops `court__path--upcoming`.
   */
  const stages = useMemo(() => new Array<Stage | undefined>(moves.length), [moves, focusRole]);

  const paint = useCallback(
    (t: number) => {
      moves.forEach(({ move, d }, i) => {
        const ref = refs.current[i];
        if (!ref?.group || !ref.ahead) return;
        const stage: Stage =
          t < move.at - LOOKAHEAD_MS || t >= move.end ? "hidden" : t < move.at ? "upcoming" : "active";
        if (stage === "active") {
          const from = distanceAlong(move, t);
          ref.ahead.setAttribute("d", subPathData(move.path, from, move.path.length));
          ref.ahead.style.strokeDashoffset = from.toFixed(2);
        } else if (stages[i] !== stage && stage === "upcoming") {
          ref.ahead.setAttribute("d", d);
          ref.ahead.style.strokeDashoffset = "0";
        }
        if (stages[i] !== stage) {
          ref.group.setAttribute("visibility", stage === "hidden" ? "hidden" : "visible");
          ref.group.classList.toggle("court__path--upcoming", stage === "upcoming");
        }
        stages[i] = stage;
      });
    },
    [moves, stages],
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
            visibility="hidden"
            className={`${focusClass("court__path", focusRole, role)} court__path--${move.kind}`}
            stroke={color}
          >
            <path ref={setRef("ahead")} className="court__path-ahead" d={d} />
            {arrow && <polygon ref={setRef("arrow")} className="court__arrow" points={arrow} fill={color} />}
          </g>
        );
      })}
    </g>
  );
};
