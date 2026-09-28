import type { Move, Point, Scene, Track } from "../model/types";

interface PreparedTrack {
  moves: readonly Move[];
  /** starts[i] = position at moves[i].at, evaluated with moves 0..i-1 only. */
  starts: readonly Point[];
}

const cache = new WeakMap<Track, PreparedTrack>();

const easeInOutQuad = (p: number): number =>
  p < 0.5 ? 2 * p * p : 1 - (-2 * p + 2) ** 2 / 2;

const lerp = (a: number, b: number, p: number): number => a + (b - a) * p;

const interpolate = (from: Point, move: Move, t: number): Point => {
  const p = move.duration <= 0 ? 1 : Math.min(Math.max((t - move.at) / move.duration, 0), 1);
  const { to, via } = move;
  if (via) {
    const a = (1 - p) * (1 - p);
    const b = 2 * (1 - p) * p;
    const c = p * p;
    return { x: a * from.x + b * via.x + c * to.x, y: a * from.y + b * via.y + c * to.y };
  }
  const e = easeInOutQuad(p);
  return { x: lerp(from.x, to.x, e), y: lerp(from.y, to.y, e) };
};

/** Evaluates the track at t using only the first `count` moves: the latest move started at or before t wins. */
const evaluate = (start: Point, moves: readonly Move[], starts: readonly Point[], count: number, t: number): Point => {
  for (let i = count - 1; i >= 0; i--) {
    const move = moves[i];
    const from = starts[i];
    if (move && from && move.at <= t) return interpolate(from, move, t);
  }
  return start;
};

const prepare = (track: Track): PreparedTrack => {
  const cached = cache.get(track);
  if (cached) return cached;
  const moves = [...track.moves].sort((a, b) => a.at - b.at);
  const starts: Point[] = [];
  moves.forEach((move, i) => {
    starts.push(evaluate(track.start, moves, starts, i, move.at));
  });
  const prepared = { moves, starts };
  cache.set(track, prepared);
  return prepared;
};

export const positionAt = (track: Track, t: number): Point => {
  const { moves, starts } = prepare(track);
  return evaluate(track.start, moves, starts, moves.length, t);
};

export const trackDuration = (track: Track): number =>
  track.moves.reduce((max, m) => Math.max(max, m.at + m.duration), 0);

export const sceneDuration = (scene: Scene): number => {
  const tracks: readonly Track[] = scene.ball ? [...scene.players, scene.ball] : scene.players;
  return tracks.reduce((max, track) => Math.max(max, trackDuration(track)), 0);
};
