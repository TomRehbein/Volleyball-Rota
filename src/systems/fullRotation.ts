import type { CourtPosition, GameSystem, Move, PlayerTrack, Point, Role, Scene, Track } from "../model/types";
import { groupScenes } from "../model/scenes";
import { positionAt, sceneDuration, trackDuration } from "../engine/positionAt";

/** Off-court spot for the libero or the player the libero replaces. */
export const BENCH: Point = { x: -30, y: 50 };
const TRANSITION_MS = 1000;
const PAUSE_MS = 500;
const HOME_POSITIONS: readonly CourtPosition[] = [1, 2, 3, 4, 5, 6];

export interface RotationStep {
  scene: Scene;
  /** Rotations since the first step; the player starting on position p is on `rotate(p, turns)`. */
  turns: number;
  /** Start of this scene within the full rotation, in ms. */
  offset: number;
}

/** Court position after `turns` rotations (2 → 1, 1 → 6, …). */
export const rotate = (position: CourtPosition, turns: number): CourtPosition =>
  ((((position - 1 - turns) % 6) + 6) % 6 + 1) as CourtPosition;

const slotAt = (scene: Scene, position: CourtPosition): PlayerTrack => {
  const player = scene.players.find((p) => p.position === position);
  if (!player) throw new Error(`Scene "${scene.id}" has no player on position ${position}`);
  return player;
};

/**
 * Orders the serve/receive scenes into one continuous rally sequence:
 * serve, receive, rotate, serve, receive, … Every step starts after a transition during which players walk to their new spots.
 */
export const rotationSteps = (scenes: readonly Scene[]): RotationStep[] => {
  const pairs = groupScenes(scenes)
    .map(([, group]) => [group.find((s) => s.phase === "serve"), group.find((s) => s.phase === "receive")] as const)
    .filter((pair): pair is readonly [Scene, Scene] => pair[0] !== undefined && pair[1] !== undefined);

  const steps: RotationStep[] = [];
  let offset = 0;
  pairs.forEach((pair, turns) => {
    for (const scene of pair) {
      if (steps.length > 0) offset += TRANSITION_MS;
      steps.push({ scene, turns, offset });
      offset += sceneDuration(scene) + PAUSE_MS;
    }
  });
  return steps;
};

interface TrackBuilder {
  start: Point;
  moves: Move[];
  current: Point;
}

const builder = (start: Point): TrackBuilder => ({ start, moves: [], current: start });

const walkTo = (track: TrackBuilder, to: Point, at: number): void => {
  if (track.current.x === to.x && track.current.y === to.y) return;
  track.moves.push({ to, at, duration: TRANSITION_MS });
  track.current = to;
};

const play = (track: TrackBuilder, source: Track, offset: number): void => {
  track.moves.push(...source.moves.map((move) => ({ ...move, at: move.at + offset })));
  track.current = positionAt(source, trackDuration(source));
};

const benched: Track = { start: BENCH, moves: [] };

/** Builds a "Volle Rotation" scene from a system's serve/receive scenes. */
export const fullRotation = (scenes: readonly Scene[]): Scene => {
  const steps = rotationSteps(scenes);
  const first = steps[0];
  const last = steps.at(-1);
  if (!first || !last) throw new Error("Full rotation needs at least one serve/receive pair");

  const slotOf = (step: RotationStep, home: CourtPosition): PlayerTrack => slotAt(step.scene, rotate(home, step.turns));

  const roleOf = (home: CourtPosition): Role => {
    const role = steps.map((step) => slotOf(step, home).role).find((r) => r !== "L");
    if (!role) throw new Error(`Player starting on position ${home} is always replaced by the libero`);
    return role;
  };

  const players = HOME_POSITIONS.map((home) => {
    const role = roleOf(home);
    /** The player's own track, or the bench while the libero takes their spot. */
    const trackIn = (step: RotationStep): Track => {
      const slot = slotOf(step, home);
      if (slot.role === "L") return benched;
      if (slot.role !== role) throw new Error(`Scene "${step.scene.id}": expected ${role} on position ${slot.position}, got ${slot.role}`);
      return slot;
    };
    return { role, trackIn, track: builder(trackIn(first).start) };
  });

  const liberoIn = (step: RotationStep): Track => step.scene.players.find((p) => p.role === "L") ?? benched;
  const hasLibero = steps.some((step) => liberoIn(step) !== benched);
  const libero = builder(liberoIn(first).start);
  const ball = first.scene.ball && builder(first.scene.ball.start);

  const walkAll = (step: RotationStep): void => {
    const at = step.offset - TRANSITION_MS;
    for (const player of players) walkTo(player.track, player.trackIn(step).start, at);
    walkTo(libero, liberoIn(step).start, at);
    if (ball && step.scene.ball) walkTo(ball, step.scene.ball.start, at);
  };

  for (const step of steps) {
    if (step !== first) walkAll(step);
    for (const player of players) play(player.track, player.trackIn(step), step.offset);
    play(libero, liberoIn(step), step.offset);
    if (ball && step.scene.ball) play(ball, step.scene.ball, step.offset);
  }

  // Finish by walking into the serve formation of the next rotation.
  walkAll({
    scene: first.scene,
    turns: last.turns + 1,
    offset: last.offset + sceneDuration(last.scene) + PAUSE_MS + TRANSITION_MS,
  });

  const toTrack = ({ start, moves }: TrackBuilder): Track => ({ start, moves });
  return {
    id: "rotation",
    title: "Volle Rotation",
    group: "Volle Rotation",
    phase: "rotation",
    players: [
      ...players.map(({ role, track }) => ({ role, ...toTrack(track) })),
      ...(hasLibero ? [{ role: "L" as const, ...toTrack(libero) }] : []),
    ],
    ...(ball && { ball: toTrack(ball) }),
  };
};

/** Appends a generated "Volle Rotation" scene to a system. */
export const withFullRotation = (system: GameSystem): GameSystem => ({
  ...system,
  scenes: [...system.scenes, fullRotation(system.scenes)],
});
