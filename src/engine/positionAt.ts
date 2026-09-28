import type { Ease, Move, MoveKind, Point, Scene, Track } from "../model/types";
import { buildPath, pointAtLength, type Path } from "./path";
import { easeProgress } from "./motion";

/** A move with its resolved geometry. */
export interface PreparedMove {
  at: number;
  duration: number;
  end: number;
  ease: Ease;
  kind: MoveKind;
  from: Point;
  path: Path;
}

const cache = new WeakMap<Track, readonly PreparedMove[]>();

const progressAt = (move: PreparedMove, t: number): number =>
  move.duration <= 0 ? 1 : easeProgress(move.ease, (t - move.at) / move.duration, move.duration);

const pointOf = (move: PreparedMove, t: number): Point => pointAtLength(move.path, move.path.length * progressAt(move, t));

/** The latest move started at or before t wins, so a later move may interrupt a running one without jumping. */
const evaluate = (start: Point, moves: readonly PreparedMove[], t: number): Point => {
  for (let i = moves.length - 1; i >= 0; i--) {
    const move = moves[i] as PreparedMove;
    if (move.at <= t) return pointOf(move, t);
  }
  return start;
};

const prepareMove = (from: Point, move: Move): PreparedMove => ({
  at: move.at,
  duration: move.duration,
  end: move.at + move.duration,
  ease: move.ease ?? "smooth",
  kind: move.kind ?? "move",
  from,
  path: buildPath([from, ...(move.via ?? []), move.to]),
});

/** Moves sorted by start time, each with the curve it follows. Cached per track. */
export const preparedMoves = (track: Track): readonly PreparedMove[] => {
  const cached = cache.get(track);
  if (cached) return cached;
  const prepared: PreparedMove[] = [];
  for (const move of [...track.moves].sort((a, b) => a.at - b.at)) {
    prepared.push(prepareMove(evaluate(track.start, prepared, move.at), move));
  }
  cache.set(track, prepared);
  return prepared;
};

export const positionAt = (track: Track, t: number): Point => evaluate(track.start, preparedMoves(track), t);

/** Index of the move running at t, if any. */
export const activeMoveIndex = (track: Track, t: number): number | undefined => {
  const moves = preparedMoves(track);
  for (let i = moves.length - 1; i >= 0; i--) {
    const move = moves[i] as PreparedMove;
    if (move.at <= t) return t < move.end ? i : undefined;
  }
  return undefined;
};

/** Distance travelled along a move's path at time t (0 before, full length after). */
export const distanceAlong = (move: PreparedMove, t: number): number =>
  t <= move.at ? 0 : move.path.length * progressAt(move, t);

export const trackDuration = (track: Track): number =>
  track.moves.reduce((max, m) => Math.max(max, m.at + m.duration), 0);

export const sceneDuration = (scene: Scene): number => {
  const players = scene.players.reduce((max, track) => Math.max(max, trackDuration(track)), 0);
  const lastContact = scene.contacts?.at(-1)?.at ?? 0;
  return Math.max(players, lastContact);
};
