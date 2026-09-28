import type { Role, Scene } from "../../model/types";
import { ROLES } from "../../model/roles";
import { positionAt, trackDuration } from "../../engine/positionAt";
import { PLAYER_RADIUS, translate } from "./geometry";
import { focusClass } from "./focus";

interface GhostsProps {
  scene: Scene;
  focusRole?: Role;
}

/**
 * Faint markers where each player starts (with the court position they hold legally, even after switching)
 * and where they end up.
 */
export const Ghosts = ({ scene, focusRole }: GhostsProps) => (
  <g className="court__ghosts" aria-hidden="true">
    {scene.players.map((player, i) => {
      const start = player.start;
      const end = positionAt(player, trackDuration(player));
      const moved = Math.hypot(end.x - start.x, end.y - start.y) > 1;
      const color = ROLES[player.role].color;
      return (
        <g key={i} className={focusClass("court__ghost", focusRole, player.role)}>
          <g transform={translate(start)} className="court__ghost-start">
            <circle r={PLAYER_RADIUS} stroke={color} />
            {player.position !== undefined && <text>{player.position}</text>}
          </g>
          {moved && (
            <g transform={translate(end)} className="court__ghost-end">
              <circle r={PLAYER_RADIUS} stroke={color} />
            </g>
          )}
        </g>
      );
    })}
  </g>
);
