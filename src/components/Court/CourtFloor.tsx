import type { CourtPosition } from "../../model/types";
import { ZONE_CENTER } from "../../model/rules";
import { ATTACK_LINE, VIEW_BOX } from "./geometry";

interface CourtFloorProps {
  showZones: boolean;
  /** Marks the libero substitution zone next to the left sideline. */
  showSubstitutionZone: boolean;
}

const ZONES: readonly CourtPosition[] = [1, 2, 3, 4, 5, 6];

/** Static court: floor, lines, net with posts and antennas, optional zone grid and substitution zone. */
export const CourtFloor = ({ showZones, showSubstitutionZone }: CourtFloorProps) => (
  <g className="court__floor" aria-hidden="true">
    <rect className="court__free-zone" x={VIEW_BOX.x} y={VIEW_BOX.y} width={VIEW_BOX.width} height={VIEW_BOX.height} />
    <rect className="court__field court__field--opponent" x={0} y={-100} width={100} height={100} />
    <rect className="court__field" x={0} y={0} width={100} height={100} />

    {showZones && (
      <g className="court__zones">
        <line x1={100 / 3} y1={0} x2={100 / 3} y2={100} />
        <line x1={200 / 3} y1={0} x2={200 / 3} y2={100} />
        {ZONES.map((zone) => (
          <text key={zone} x={ZONE_CENTER[zone].x} y={ZONE_CENTER[zone].y}>
            {zone}
          </text>
        ))}
      </g>
    )}

    {showSubstitutionZone && (
      <g className="court__substitution">
        <line x1={-2.5} y1={ATTACK_LINE} x2={-2.5} y2={100} />
        <text x={-9.5} y={(ATTACK_LINE + 100) / 2} transform={`rotate(-90 -9.5 ${(ATTACK_LINE + 100) / 2})`}>
          Wechselzone
        </text>
      </g>
    )}

    <g className="court__lines">
      <rect x={0} y={-100} width={100} height={200} />
      <line x1={0} y1={ATTACK_LINE} x2={100} y2={ATTACK_LINE} />
      <line x1={0} y1={-ATTACK_LINE} x2={100} y2={-ATTACK_LINE} />
    </g>
    <g className="court__lines court__lines--dashed">
      <line x1={-12} y1={ATTACK_LINE} x2={-1} y2={ATTACK_LINE} />
      <line x1={101} y1={ATTACK_LINE} x2={112} y2={ATTACK_LINE} />
    </g>

    <line className="court__net" x1={-5} y1={0} x2={105} y2={0} />
    <circle className="court__post" cx={-5} cy={0} r={1.4} />
    <circle className="court__post" cx={105} cy={0} r={1.4} />
    <rect className="court__antenna" x={-0.6} y={-1.6} width={1.2} height={3.2} />
    <rect className="court__antenna" x={99.4} y={-1.6} width={1.2} height={3.2} />
  </g>
);
