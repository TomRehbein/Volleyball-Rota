import type { Role, Scene } from "../../model/types";
import type { FrameSource } from "../../engine/useFrame";
import { CourtFloor } from "./CourtFloor";
import { OverlapOverlay } from "./OverlapOverlay";
import { Ghosts } from "./Ghosts";
import { PlayerPaths } from "./PlayerPaths";
import { Trails } from "./Trails";
import { Tokens } from "./Tokens";
import { Ball } from "./Ball";
import { VIEW_BOX } from "./geometry";
import "./Court.css";

export interface CourtView {
  /** Highlights this role (token + path) and dims everyone else. */
  focusRole?: Role;
  /** Draws every move as a curve with arrow head, plus start/end markers. */
  showPaths?: boolean;
  /** Overlays the six court zones. */
  showZones?: boolean;
  /** Shows the rotation-order check around every serve. */
  showOverlap?: boolean;
}

interface CourtProps extends CourtView {
  scene: Scene;
  timeline: FrameSource;
}

export const Court = ({ scene, timeline, focusRole, showPaths = false, showZones = false, showOverlap = false }: CourtProps) => {
  const hasLibero = scene.players.some((p) => p.role === "L");
  const hasGhosts = showPaths && scene.phase !== "rotation";

  return (
    <svg
      className="court"
      viewBox={`${VIEW_BOX.x} ${VIEW_BOX.y} ${VIEW_BOX.width} ${VIEW_BOX.height}`}
      role="img"
      aria-label={scene.title}
    >
      <CourtFloor showZones={showZones} showSubstitutionZone={hasLibero} />
      {showOverlap && <OverlapOverlay scene={scene} timeline={timeline} />}
      {hasGhosts && <Ghosts scene={scene} focusRole={focusRole} />}
      {showPaths ? (
        <PlayerPaths scene={scene} timeline={timeline} focusRole={focusRole} />
      ) : (
        <Trails scene={scene} timeline={timeline} focusRole={focusRole} />
      )}
      <Tokens scene={scene} timeline={timeline} focusRole={focusRole} />
      {scene.contacts && <Ball contacts={scene.contacts} timeline={timeline} />}
    </svg>
  );
};
