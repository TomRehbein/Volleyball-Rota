import type { Point } from "../../model/types";

/** Own half plus a strip of the opponent's side, the bench/substitution zone left and the service area below. */
export const VIEW_BOX = { x: -12, y: -16, width: 124, height: 133 };
export const PLAYER_RADIUS = 5.5;
export const BALL_RADIUS = 2.3;
/** Ball height (m) → upward offset in court units; a gentle tilt so the arc stays on screen. */
export const HEIGHT_OFFSET_PER_M = 2.5;
export const ATTACK_LINE = 100 / 3;

export const translate = ({ x, y }: Point): string => `translate(${x.toFixed(2)} ${y.toFixed(2)})`;

/** Small triangle at the end of a path, pointing along `direction`. */
export const arrowHead = (tip: Point, direction: Point, size: number): string => {
  const back = { x: tip.x - direction.x * size * 1.6, y: tip.y - direction.y * size * 1.6 };
  const side = { x: -direction.y * size, y: direction.x * size };
  const pts = [tip, { x: back.x + side.x, y: back.y + side.y }, { x: back.x - side.x, y: back.y - side.y }];
  return pts.map((p) => `${p.x.toFixed(2)},${p.y.toFixed(2)}`).join(" ");
};
