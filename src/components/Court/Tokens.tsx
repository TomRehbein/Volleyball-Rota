import { useCallback, useRef } from "react";
import type { Role, Scene } from "../../model/types";
import { ROLES } from "../../model/roles";
import { courtPositionAt, isBackRow } from "../../model/rules";
import { positionAt } from "../../engine/positionAt";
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
  badge: SVGGElement | null;
  badgeText: SVGTextElement | null;
}

/** Badge centre, tucked into the upper right of the player circle. */
const BADGE_OFFSET = PLAYER_RADIUS * 0.55;

/** Players: role letter, court position badge, back-row ring. */
export const Tokens = ({ scene, timeline, focusRole }: TokensProps) => {
  const refs = useRef<TokenRefs[]>([]);

  const paint = useCallback(
    (t: number) => {
      scene.players.forEach((player, i) => {
        const ref = refs.current[i];
        if (!ref?.root) return;
        ref.root.setAttribute("transform", translate(positionAt(player, t)));

        const position = courtPositionAt(player, t);
        ref.root.classList.toggle("court__token--benched", position === undefined && player.positions !== undefined);
        ref.root.classList.toggle("court__token--back-row", position !== undefined && isBackRow(position));
        ref.badge?.setAttribute("visibility", position === undefined ? "hidden" : "visible");
        if (ref.badgeText && position !== undefined) ref.badgeText.textContent = String(position);
      });
    },
    // focusRole re-renders the class attribute and drops the classes set here, so repaint when it changes.
    [scene, focusRole],
  );
  useFrame(timeline, paint);

  return (
    <g className="court__tokens">
      {scene.players.map((player, i) => {
        const style = ROLES[player.role];
        const setRef = <K extends keyof TokenRefs>(key: K) => (el: TokenRefs[K]) => {
          refs.current[i] = { ...(refs.current[i] ?? { root: null, badge: null, badgeText: null }), [key]: el };
        };
        return (
          <g key={i} ref={setRef("root")} className={focusClass("court__token", focusRole, player.role)}>
            <circle className="court__token-body" r={PLAYER_RADIUS} fill={style.color} />
            <circle className="court__token-ring" r={PLAYER_RADIUS - 1.3} />
            <text className="court__token-label" fill={style.textColor} x={-0.6} y={0.5}>
              {style.label}
            </text>
            <g ref={setRef("badge")} className="court__badge" transform={`translate(${BADGE_OFFSET} ${-BADGE_OFFSET})`}>
              <circle r={1.9} />
              <text ref={setRef("badgeText")}>{player.position ?? ""}</text>
            </g>
          </g>
        );
      })}
    </g>
  );
};
