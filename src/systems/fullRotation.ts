import type {
  Chapter,
  Contact,
  CourtPosition,
  GameSystem,
  Move,
  Pace,
  PlayerTrack,
  Point,
  PositionChange,
  Reception,
  Role,
  Scene,
  Track,
} from "../model/types";
import { groupScenes } from "../model/scenes";
import { positionAt, sceneDuration, trackDuration } from "../engine/positionAt";
import { resolveMove } from "./defineScene";
import { ZONE_CENTER } from "../model/rules";

/** Off-court spot for the libero or the player the libero replaces: in the substitution zone next to the left sideline. */
export const BENCH: Point = { x: -6, y: 62 };

/** Walking from the end of one scene into the formation of the next. */
const TRANSITION_MS = 2000;
/** Rotating: back to the own zone, one zone clockwise, then into the new formation. */
const TO_ZONE_MS = 2000;
const RING_MS = 1600;
const ROTATE_TRANSITION_MS = TO_ZONE_MS + RING_MS + TRANSITION_MS;
const PAUSE_MS = 500;
const HOME_POSITIONS: readonly CourtPosition[] = [1, 2, 3, 4, 5, 6];
const PACES: readonly Pace[] = ["walk", "jog", "run", "sprint"];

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
      const previous = steps.at(-1);
      if (previous) offset += previous.turns === turns ? TRANSITION_MS : ROTATE_TRANSITION_MS;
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
  positions: PositionChange[];
}

const builder = (start: Point, position: CourtPosition | undefined): TrackBuilder => ({
  start,
  moves: [],
  current: start,
  positions: [{ at: 0, ...(position && { position }) }],
});

/** Walks to `to` between `from` and `arrive` at the slowest pace that makes it in time. */
const walkTo = (track: TrackBuilder, to: Point, from: number, arrive: number): void => {
  if (track.current.x === to.x && track.current.y === to.y) return;
  const window = arrive - from;
  const pace = PACES.find((p) => resolveMove(track.current, { to, arrive, pace: p }).at >= from);
  track.moves.push(
    pace ? resolveMove(track.current, { to, arrive, pace }) : resolveMove(track.current, { to, at: from, duration: window }),
  );
  track.current = to;
};

const setPosition = (track: TrackBuilder, at: number, position: CourtPosition | undefined): void => {
  const last = track.positions.at(-1);
  if (last?.position === position) return;
  track.positions.push({ at, ...(position && { position }) });
};

const play = (track: TrackBuilder, source: Track, offset: number): void => {
  track.moves.push(...source.moves.map((move) => ({ ...move, at: move.at + offset })));
  track.current = positionAt(source, trackDuration(source));
};

const benched: PlayerTrack = { role: "L", start: BENCH, moves: [] };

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

  const liberoIn = (step: RotationStep): PlayerTrack => step.scene.players.find((p) => p.role === "L") ?? benched;

  const players = HOME_POSITIONS.map((home) => {
    const role = roleOf(home);
    /** The player's own track, or the bench while the libero takes their spot. */
    const trackIn = (step: RotationStep): PlayerTrack => {
      const slot = slotOf(step, home);
      if (slot.role === "L") return benched;
      if (slot.role !== role) throw new Error(`Scene "${step.scene.id}": expected ${role} on position ${slot.position}, got ${slot.role}`);
      return slot;
    };
    const firstTrack = trackIn(first);
    return { role, trackIn, track: builder(firstTrack.start, firstTrack.position) };
  });

  const hasLibero = steps.some((step) => liberoIn(step) !== benched);
  const firstLibero = liberoIn(first);
  const libero = { role: "L" as const, trackIn: liberoIn, track: builder(firstLibero.start, firstLibero.position) };
  const everyone = hasLibero ? [...players, libero] : players;

  /** Index in the generated scene of the player who is on `position` in `step`. */
  const indexOf = (step: RotationStep, scenePlayer: PlayerTrack): number =>
    everyone.findIndex((player) => player.trackIn(step) === scenePlayer);

  const contacts: Contact[] = [];
  const chapters: Chapter[] = [];
  const receptions: Reception[] = [];

  const enter = (step: RotationStep, previous: RotationStep | undefined): void => {
    const end = step.offset;
    let from = end - TRANSITION_MS;
    if (previous && previous.turns !== step.turns) {
      // Rotate: everyone on court goes back to their zone, then all move one zone clockwise together.
      const start = end - ROTATE_TRANSITION_MS;
      chapters.push({ at: start, label: "Rotation" });
      for (const player of everyone) {
        const position = player.trackIn(previous).position;
        if (position === undefined) continue;
        const next = rotate(position, 1);
        walkTo(player.track, ZONE_CENTER[position], start, start + TO_ZONE_MS);
        walkTo(player.track, ZONE_CENTER[next], start + TO_ZONE_MS, start + TO_ZONE_MS + RING_MS);
        setPosition(player.track, start + TO_ZONE_MS, next);
      }
      from = start + TO_ZONE_MS + RING_MS;
    }
    for (const player of everyone) {
      walkTo(player.track, player.trackIn(step).start, from, end);
      setPosition(player.track, end, player.trackIn(step).position);
    }
  };

  steps.forEach((step, i) => {
    if (i > 0) enter(step, steps[i - 1]);
    chapters.push({ at: step.offset, label: step.scene.title });
    for (const player of everyone) play(player.track, player.trackIn(step), step.offset);
    for (const { from, until, receivers } of step.scene.receptions ?? []) {
      receptions.push({ from: from + step.offset, until: until + step.offset, receivers });
    }
    for (const contact of step.scene.contacts ?? []) {
      const scenePlayer = contact.player === undefined ? undefined : step.scene.players[contact.player];
      const index = scenePlayer ? indexOf(step, scenePlayer) : -1;
      const shifted = { at: contact.at + step.offset, action: contact.action, point: contact.point };
      contacts.push(index >= 0 ? { ...shifted, player: index } : shifted);
    }
  });

  // Finish by rotating into the serve formation of the next round.
  enter(
    {
      scene: first.scene,
      turns: last.turns + 1,
      offset: last.offset + sceneDuration(last.scene) + PAUSE_MS + ROTATE_TRANSITION_MS,
    },
    last,
  );

  return {
    id: "rotation",
    title: "Volle Rotation",
    group: "Volle Rotation",
    phase: "rotation",
    players: everyone.map(({ role, track }) => ({
      role,
      start: track.start,
      moves: track.moves,
      positions: track.positions,
    })),
    contacts,
    chapters,
    receptions,
  };
};

/** Appends a generated "Volle Rotation" scene to a system. */
export const withFullRotation = (system: GameSystem): GameSystem => ({
  ...system,
  scenes: [...system.scenes, fullRotation(system.scenes)],
});
