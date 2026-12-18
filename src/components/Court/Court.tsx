import type { Role, Scene } from "../../model/types";
import type { FrameSource } from "../../engine/useFrame";
import { ReceptionOverlay } from "./ReceptionOverlay";
import { CourtFloor } from "./CourtFloor";
import { OverlapOverlay } from "./OverlapOverlay";
import { PlayerPaths } from "./PlayerPaths";
import { Trails } from "./Trails";
import { Tokens } from "./Tokens";
import { Ball } from "./Ball";
import { VIEW_BOX } from "./geometry";
import "./Court.css";

export interface CourtView {
  /** Highlights this role (token + path) and dims everyone else. */
  focusRole?: Role;
  /** Draws each move as a curve with arrow head shortly before and while it is run. */
  showPaths?: boolean;
  /** Overlays the six court zones. */
  showZones?: boolean;
  showResponsibilities?: boolean;
  /** Shows the rotation-order check around every serve. */
  showOverlap?: boolean;
}

interface CourtProps extends CourtView {
  scene: Scene;
  timeline: FrameSource;
}

export const Court = ({ scene, timeline, focusRole, showPaths = false, showZones = false, showResponsibilities, showOverlap = false }: CourtProps) => {
  const hasLibero = scene.players.some((p) => p.role === "L");

  return (
    <svg
      className="court"
      viewBox={`${VIEW_BOX.x} ${VIEW_BOX.y} ${VIEW_BOX.width} ${VIEW_BOX.height}`}
      role="img"
      aria-label={scene.title}
    >
      <CourtFloor showZones={showZones} showSubstitutionZone={hasLibero} />
      {showResponsibilities && scene.receptions?.length ? (
        <ReceptionOverlay scene={scene} timeline={timeline} focusRole={focusRole} />
      ) : null}
      {showOverlap && <OverlapOverlay scene={scene} timeline={timeline} />}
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
