/**
 * Coordinates are percentages of the own half court:
 * x: 0 = left sideline, 100 = right sideline (viewed from behind the own endline)
 * y: 0 = net, 100 = own endline. y < 0 is the opponent side, y > 100 is behind the endline.
 */
export interface Point {
  x: number;
  y: number;
}

export type Role = "S" | "OH" | "MB" | "OPP" | "L";

/** Court position 1–6 (1 = right back, rotating counter-clockwise to 6 = middle back). */
export type CourtPosition = 1 | 2 | 3 | 4 | 5 | 6;

export interface Move {
  to: Point;
  /** Optional quadratic Bézier control point for a curved path. */
  via?: Point;
  /** Start time in ms, relative to scene start. */
  at: number;
  /** Duration in ms. */
  duration: number;
}

export interface Track {
  start: Point;
  moves: Move[];
}

export interface PlayerTrack extends Track {
  role: Role;
  /** Court position at scene start; omitted for off-court players (e.g. libero in a full-rotation scene). */
  position?: CourtPosition;
}

export type Phase = "serve" | "receive" | "rotation";

export interface Scene {
  /** URL-safe, unique within its system, e.g. "s1-serve". */
  id: string;
  title: string;
  /** Scenes sharing a group are shown together in the navigator, e.g. "S auf 1". */
  group: string;
  phase: Phase;
  players: PlayerTrack[];
  ball?: Track;
}

export interface GameSystem {
  /** URL-safe, globally unique, e.g. "5-1-libero-pos6". */
  id: string;
  /** Short name for the selector, e.g. "5-1". */
  name: string;
  /** One-line explanation for players. */
  description: string;
  scenes: Scene[];
}
