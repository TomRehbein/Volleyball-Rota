import type {
  BallAction,
  Contact,
  CourtPosition,
  Ease,
  Move,
  MoveKind,
  Pace,
  Phase,
  PlayerTrack,
  Point,
  Receivers,
  Role,
  Scene,
} from "../model/types";
import { buildPath } from "../engine/path";
import { paceDuration } from "../engine/motion";
import { positionAt } from "../engine/positionAt";

/** Either the start time or the arrival time; the other one follows from path length and pace. */
type MoveTiming = { at: number; arrive?: never } | { arrive: number; at?: never };

export type MoveSpec = MoveTiming & {
  to: Point;
  via?: readonly Point[];
  /** Defaults to `run`. Ignored when `duration` is given. */
  pace?: Pace;
  /** Explicit duration in ms; prefer `pace`. */
  duration?: number;
  ease?: Ease;
  kind?: MoveKind;
};

export interface PlayerSpec {
  role: Role;
  position: CourtPosition;
  start: Point;
  moves?: readonly MoveSpec[];
}

/** A ball touch by the player on `by`, or at a fixed `point` (opponent, floor). */
export type ContactSpec = { at: number; action: BallAction } & ({ by: CourtPosition; point?: never } | { point: Point; by?: never });

export interface SceneSpec {
  id: string;
  title: string;
  group: string;
  phase: Exclude<Phase, "rotation">;
  players: readonly PlayerSpec[];
  receivers?: Receivers;
  ball?: readonly ContactSpec[];
}

/** Turns a move spec that starts at `from` into a timed move. */
export const resolveMove = (from: Point, spec: MoveSpec): Move => {
  const ease = spec.ease ?? "smooth";
  const length = buildPath([from, ...(spec.via ?? []), spec.to]).length;
  const duration = spec.duration ?? paceDuration(length, spec.pace ?? "run", ease);
  const at = spec.at !== undefined ? spec.at : spec.arrive - duration;
  return {
    to: spec.to,
    ...(spec.via && { via: spec.via }),
    at,
    duration,
    ...(spec.ease && { ease: spec.ease }),
    ...(spec.kind && { kind: spec.kind }),
  };
};

const resolvePlayer = ({ role, position, start, moves = [] }: PlayerSpec): PlayerTrack => {
  let from = start;
  const resolved = moves.map((spec) => {
    const move = resolveMove(from, spec);
    from = spec.to;
    return move;
  });
  return { role, position, start, moves: resolved };
};

/** Builds a playable scene: derives move timings from pace and pins ball contacts to the touching player. */
export const defineScene = ({ ball, receivers, ...spec }: SceneSpec): Scene => {
  const players = spec.players.map(resolvePlayer);
  const contacts = ball?.map((contact): Contact => {
    if (contact.by === undefined) return { at: contact.at, action: contact.action, point: contact.point };
    const player = players.findIndex((p) => p.position === contact.by);
    const track = players[player];
    if (!track) throw new Error(`Scene "${spec.id}": no player on position ${contact.by}`);
    return { at: contact.at, action: contact.action, point: positionAt(track, contact.at), player };
  });
  const scene: Scene = { ...spec, players, ...(contacts && { contacts }) };
  if (receivers) {
    const pass = contacts?.find((contact) => contact.action === "pass");
    if (!pass) throw new Error(`Scene "${spec.id}": receivers need a pass`);
    scene.receptions = [{ from: 0, until: pass.at, receivers }];
  }
  return scene;
};
