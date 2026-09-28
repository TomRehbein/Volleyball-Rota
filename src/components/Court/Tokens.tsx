import { useCallback, useRef } from "react";
import type { Role, Scene } from "../../model/types";
import { ROLES } from "../../model/roles";
import { courtPositionAt, isBackRow } from "../../model/rules";
import { positionAt } from "../../engine/positionAt";
import { ballAt } from "../../engine/ball";
import { useFrame, type FrameSource } from "../../engine/useFrame";
import { PLAYER_RADIUS, translate } from "./geometry";
import { focusClass } from "./focus";

interface TokensProps {
  scene: Scene;
  timeline: FrameSource;
  focusRole?: Role;
}

interface TokenRefs {
  root: SVGGElement | null;
  facing: SVGGElement | null;
  badge: SVGGElement | null;
  badgeText: SVGTextElement | null;
}

/** Facing when there is no ball: towards the net. */
const NET_DIRECTION = -90;

/** Players: role letter, court position badge, back-row ring, facing wedge towards the ball. */
export const Tokens = ({ scene, timeline, focusRole }: TokensProps) => {
  const refs = useRef<TokenRefs[]>([]);

  const paint = useCallback(
    (t: number) => {
      const ball = scene.contacts && ballAt(scene.contacts, t);
      scene.players.forEach((player, i) => {
        const ref = refs.current[i];
        if (!ref?.root) return;
        const at = positionAt(player, t);
        ref.root.setAttribute("transform", translate(at));

        const angle = ball
          ? (Math.atan2(ball.ground.y - at.y, ball.ground.x - at.x) * 180) / Math.PI
          : NET_DIRECTION;
        ref.facing?.setAttribute("transform", `rotate(${angle.toFixed(1)})`);

        const position = courtPositionAt(player, t);
        ref.root.classList.toggle("court__token--benched", position === undefined && player.positions !== undefined);
        ref.root.classList.toggle("court__token--back-row", position !== undefined && isBackRow(position));
        ref.badge?.setAttribute("visibility", position === undefined ? "hidden" : "visible");
        if (ref.badgeText && position !== undefined) ref.badgeText.textContent = String(position);
      });
    },
    [scene],
  );
  useFrame(timeline, paint);

  return (
    <g className="court__tokens">
      {scene.players.map((player, i) => {
        const style = ROLES[player.role];
        const setRef = <K extends keyof TokenRefs>(key: K) => (el: TokenRefs[K]) => {
          refs.current[i] = { ...(refs.current[i] ?? { root: null, facing: null, badge: null, badgeText: null }), [key]: el };
        };
        return (
          <g key={i} ref={setRef("root")} className={focusClass("court__token", focusRole, player.role)}>
            <g ref={setRef("facing")} className="court__facing">
              <path d={`M${PLAYER_RADIUS - 0.6} -2.4 L${PLAYER_RADIUS + 2.2} 0 L${PLAYER_RADIUS - 0.6} 2.4 Z`} fill={style.color} />
            </g>
            <circle className="court__token-body" r={PLAYER_RADIUS} fill={style.color} />
            <circle className="court__token-ring" r={PLAYER_RADIUS - 1.3} />
            <text className="court__token-label" fill={style.textColor}>
              {style.label}
            </text>
            <g ref={setRef("badge")} className="court__badge" transform={`translate(${PLAYER_RADIUS - 0.8} ${-PLAYER_RADIUS + 0.8})`}>
              <circle r={2.5} />
              <text ref={setRef("badgeText")}>{player.position ?? ""}</text>
            </g>
          </g>
        );
      })}
    </g>
  );
};
