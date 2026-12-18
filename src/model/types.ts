/**
 * Coordinates are percentages of the own half court:
 * x: 0 = left sideline, 100 = right sideline (viewed from behind the own endline)
 * y: 0 = net, 100 = own endline. y < 0 is the opponent side, y > 100 is behind the endline.
 */
export interface Point {
  x: number;
  y: number;
}

/** `U` = universal player in systems without fixed positions (6-0). */
export type Role = "S" | "OH" | "MB" | "OPP" | "L" | "U";

/** Court position 1–6 (1 = right back, rotating counter-clockwise to 6 = middle back). */
export type CourtPosition = 1 | 2 | 3 | 4 | 5 | 6;

/** Top speed of a move, see `PACE_SPEED`. */
export type Pace = "walk" | "jog" | "run" | "sprint";

/** Speed profile: `smooth` accelerates and stops, `in` ends at full speed (e.g. into a jump), `out` starts at full speed. */
export type Ease = "smooth" | "in" | "out" | "linear";

/** What a move is for; drives the line style of the drawn path. */
export type MoveKind = "move" | "approach" | "cover" | "return";

export interface Move {
  to: Point;
  /** Waypoints the curve passes through on the way to `to`. */
  via?: readonly Point[];
  /** Start time in ms, relative to scene start. */
  at: number;
  /** Duration in ms. */
  duration: number;
  /** Defaults to `smooth`. */
  ease?: Ease;
  /** Defaults to `move`. */
  kind?: MoveKind;
}

export interface Track {
  start: Point;
  moves: readonly Move[];
}

export interface PositionChange {
  at: number;
  /** Undefined while the player is off court (bench). */
  position?: CourtPosition;
}

export interface PlayerTrack extends Track {
  role: Role;
  /** Court position at scene start; omitted when it changes during the scene (see `positions`). */
  position?: CourtPosition;
  /** Court position over time, e.g. in a full-rotation scene. */
  positions?: readonly PositionChange[];
}

export type BallAction = "serve" | "pass" | "set" | "attack" | "dig" | "block" | "land";

/** A ball touch. The ball flies in a straight line (plus height arc) from one contact to the next. */
export interface Contact {
  at: number;
  action: BallAction;
  /** Ground position of the ball at the contact. */
  point: Point;
  /** Index into `scene.players`; undefined for the opponent or the floor. */
  player?: number;
}

export type Phase = "serve" | "receive" | "defense" | "rotation";

/** A labelled section of a long scene, e.g. one rally inside the full rotation. */
export interface Chapter {
  at: number;
  label: string;
}

/** Receivers from left to right, short row before deep row. */
export type Receivers =
  | readonly [CourtPosition, CourtPosition, CourtPosition]
  | readonly [4, 5, 6, 1]
  | readonly [4, 6, 2, 5, 1];

export interface Reception {
  from: number;
  until: number;
  receivers: Receivers;
}

export interface Scene {
  receptions?: readonly Reception[];
  /** URL-safe, unique within its system, e.g. "s1-serve". */
  id: string;
  title: string;
  /** Scenes sharing a group are shown together in the navigator, e.g. "S auf 1". */
  group: string;
  phase: Phase;
  players: PlayerTrack[];
  /** Ball contacts in chronological order; the last one should be `land`. */
  contacts?: readonly Contact[];
  chapters?: readonly Chapter[];
}

/** Independent choices within a system, also the URL query parameter: serve receive formation and defense. */
export type VariantAxis = "annahme" | "abwehr";

export interface VariantOption {
  /** URL-safe, unique within its axis, e.g. "w". */
  id: string;
  /** Chip label, e.g. "W-Form". */
  label: string;
  /** One-line explanation for players. */
  hint: string;
}

export type VariantOptions = Partial<Record<VariantAxis, readonly [VariantOption, ...VariantOption[]]>>;

export type VariantSelection = Partial<Record<VariantAxis, string>>;

export interface GameSystem {
  /** URL-safe, globally unique, e.g. "5-1-libero-pos6". */
  id: string;
  /** Short name for the selector, e.g. "5-1". */
  name: string;
  /** One-line explanation for players. */
  description: string;
  scenes: Scene[];
  /** Choosable variants per axis; the first option is the default. */
  variants?: VariantOptions;
  /** The option per axis these scenes show. */
  selected?: VariantSelection;
}
