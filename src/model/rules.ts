import type { CourtPosition, PlayerTrack, Point } from "./types";

/** Centre of each court zone; the rotation moves every player one zone clockwise along this ring. */
export const ZONE_CENTER: Record<CourtPosition, Point> = {
  1: { x: 83, y: 83 },
  2: { x: 83, y: 17 },
  3: { x: 50, y: 17 },
  4: { x: 17, y: 17 },
  5: { x: 17, y: 83 },
  6: { x: 50, y: 83 },
};

/**
 * Neighbours that must keep their order at the moment of the serve (receiving team only):
 * front-row players in front of their back-row partner, and left before right within a row.
 */
export interface OverlapPair {
  /** Must be in front of (front-back) or left of (left-right) `b`. */
  a: CourtPosition;
  b: CourtPosition;
  kind: "front-back" | "left-right";
}

export const OVERLAP_PAIRS: readonly OverlapPair[] = [
  { a: 4, b: 5, kind: "front-back" },
  { a: 3, b: 6, kind: "front-back" },
  { a: 2, b: 1, kind: "front-back" },
  { a: 4, b: 3, kind: "left-right" },
  { a: 3, b: 2, kind: "left-right" },
  { a: 5, b: 6, kind: "left-right" },
  { a: 6, b: 1, kind: "left-right" },
];

export const isInOrder = ({ kind }: OverlapPair, a: Point, b: Point): boolean => (kind === "front-back" ? a.y < b.y : a.x < b.x);

/** Court position of a player at t; undefined while off court. */
export const courtPositionAt = (player: PlayerTrack, t: number): CourtPosition | undefined => {
  if (!player.positions) return player.position;
  let current: CourtPosition | undefined;
  for (const change of player.positions) {
    if (change.at > t) break;
    current = change.position;
  }
  return current;
};

export const isBackRow = (position: CourtPosition): boolean => position === 1 || position === 5 || position === 6;
