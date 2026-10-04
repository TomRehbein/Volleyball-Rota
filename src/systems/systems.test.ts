import { describe, it, expect } from "vitest";
import type { GameSystem, PlayerTrack, Point, Scene } from "../model/types";
import { ALL_SYSTEMS, SYSTEMS, DEFAULT_SYSTEM_ID, getSystem } from "./index";
import { positionAt, preparedMoves, sceneDuration } from "../engine/positionAt";
import { METERS_PER_UNIT } from "../engine/motion";
import { courtPositionAt, isInOrder, OVERLAP_PAIRS } from "../model/rules";
import { systemLabel } from "./testing";

const SAMPLE_STEP_MS = 20;
/** Loose plausibility box for players: bench at x = -7, server behind the endline up to y = 110. */
const PLAYER_BOUNDS = { minX: -10, maxX: 110, minY: -10, maxY: 120 };
/** Top sprint speed plus a small margin. */
const MAX_SPEED = 6.5;
/** Passer and setter must be (nearly) standing when they play the ball. */
const MAX_CONTACT_SPEED = 1.5;
/** Two players' centres never come closer than this (units, 100 = 9 m): about half a metre. */
const MIN_DISTANCE = 5;

const distance = (a: Point, b: Point): number => Math.hypot(a.x - b.x, a.y - b.y);

const speedAt = (player: PlayerTrack, t: number): number =>
  (distance(positionAt(player, t - 25), positionAt(player, t + 25)) * METERS_PER_UNIT) / 0.05;

const sampleTimes = (scene: Scene): number[] => {
  const end = sceneDuration(scene);
  const times: number[] = [];
  for (let t = 0; t <= end; t += SAMPLE_STEP_MS) times.push(t);
  return times;
};

const playedScenes = (system: GameSystem): Scene[] => system.scenes.filter((s) => s.phase !== "rotation");

describe("systems registry", () => {
  it("has unique system ids", () => {
    const ids = SYSTEMS.map((s) => s.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("resolves the default system", () => {
    expect(getSystem(DEFAULT_SYSTEM_ID)?.id).toBe(DEFAULT_SYSTEM_ID);
    expect(getSystem("does-not-exist")).toBeUndefined();
  });
});

describe.each(ALL_SYSTEMS.map((s) => [systemLabel(s), s] as const))("system %s", (_id, system) => {
  it("has at least one scene", () => {
    expect(system.scenes.length).toBeGreaterThan(0);
  });

  it("has unique, URL-safe scene ids", () => {
    const ids = system.scenes.map((s) => s.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of ids) expect(id).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
  });

  it("has exactly 6 players on positions 1–6 in every played scene", () => {
    for (const scene of playedScenes(system)) {
      const positions = scene.players.map((p) => p.position).sort();
      expect(positions, scene.id).toEqual([1, 2, 3, 4, 5, 6]);
    }
  });

  it("has a non-empty group per scene and unique group+phase pairs", () => {
    for (const scene of system.scenes) expect(scene.group.trim(), scene.id).not.toBe("");
    const keys = system.scenes.map((s) => `${s.group}|${s.phase}`);
    expect(new Set(keys).size).toBe(keys.length);
  });

  it("lets the serving team start on its target spots (only the server moves)", () => {
    for (const scene of system.scenes.filter((s) => s.phase === "serve")) {
      for (const player of scene.players.filter((p) => p.position !== 1)) {
        expect(player.moves, `${scene.id} position ${player.position}`).toEqual([]);
      }
    }
  });

  it("has moves that start at or after 0, go somewhere and never overlap", () => {
    for (const scene of system.scenes) {
      scene.players.forEach((player, i) => {
        const moves = preparedMoves(player);
        moves.forEach((move, j) => {
          const label = `${scene.id}/player#${i} move#${j}`;
          expect(move.at, label).toBeGreaterThanOrEqual(0);
          expect(move.duration, label).toBeGreaterThan(0);
          expect(move.path.length, label).toBeGreaterThan(0);
          const next = moves[j + 1];
          if (next) expect(next.at, `${label} overlaps the next move`).toBeGreaterThanOrEqual(move.end);
        });
      });
    }
  });

  it("never lets a player run faster than a sprint", () => {
    for (const scene of system.scenes) {
      scene.players.forEach((player, i) => {
        for (const t of sampleTimes(scene)) {
          expect(speedAt(player, t), `${scene.id}/player#${i} @${t}ms`).toBeLessThanOrEqual(MAX_SPEED);
        }
      });
    }
  });

  it("keeps players within plausible coordinates", () => {
    for (const scene of system.scenes) {
      scene.players.forEach((player, i) => {
        for (const t of sampleTimes(scene)) {
          const { x, y } = positionAt(player, t);
          const label = `${scene.id}/player#${i} @${t}ms`;
          expect(x, label).toBeGreaterThanOrEqual(PLAYER_BOUNDS.minX);
          expect(x, label).toBeLessThanOrEqual(PLAYER_BOUNDS.maxX);
          expect(y, label).toBeGreaterThanOrEqual(PLAYER_BOUNDS.minY);
          expect(y, label).toBeLessThanOrEqual(PLAYER_BOUNDS.maxY);
        }
      });
    }
  });

  // The generated full rotation is exempt: undoing the switch before rotating crosses paths by design.
  it("keeps players from running into each other", () => {
    for (const scene of playedScenes(system)) {
      for (const t of sampleTimes(scene)) {
        const points = scene.players.map((p) => positionAt(p, t));
        points.forEach((a, i) =>
          points.slice(i + 1).forEach((b, j) => {
            expect(distance(a, b), `${scene.id} players #${i}/#${i + j + 1} @${t}ms`).toBeGreaterThanOrEqual(MIN_DISTANCE);
          }),
        );
      }
    }
  });

  it("has a ball rally from the serve (or the opponent's first touch in defense) to landing in every scene", () => {
    for (const scene of system.scenes) {
      const contacts = scene.contacts ?? [];
      if (scene.phase === "defense") expect(contacts[0]?.player, scene.id).toBeUndefined();
      else expect(contacts[0]?.action, scene.id).toBe("serve");
      expect(contacts.at(-1)?.action, scene.id).toBe("land");
      contacts.slice(1).forEach((contact, i) => expect(contact.at, scene.id).toBeGreaterThan((contacts[i] ?? contact).at));
    }
  });

  it("puts the ball where the touching player is", () => {
    for (const scene of system.scenes) {
      for (const contact of scene.contacts ?? []) {
        const player = contact.player === undefined ? undefined : scene.players[contact.player];
        if (!player) continue;
        const label = `${scene.id} ${contact.action} @${contact.at}ms`;
        expect(distance(positionAt(player, contact.at), contact.point), label).toBeLessThan(0.01);
        if (contact.action === "pass" || contact.action === "set" || contact.action === "dig") {
          expect(speedAt(player, contact.at), `${label}: player still running`).toBeLessThanOrEqual(MAX_CONTACT_SPEED);
        }
      }
    }
  });

  it("starts attack coverage in serve receive only once the set shows where the attack goes", () => {
    for (const scene of system.scenes.filter((s) => s.phase === "receive")) {
      const set = scene.contacts?.find((c) => c.action === "set");
      if (!set) continue;
      scene.players.forEach((player, i) => {
        for (const move of player.moves.filter((m) => m.kind === "cover")) {
          expect(move.at, `${scene.id}/player#${i} cover to ${JSON.stringify(move.to)}`).toBeGreaterThanOrEqual(set.at);
        }
      });
    }
  });

  it("keeps the receiving team in rotation order at the opponent's serve", () => {
    for (const scene of system.scenes) {
      for (const serve of (scene.contacts ?? []).filter((c) => c.action === "serve" && c.player === undefined)) {
        const onCourt = scene.players.filter((p) => courtPositionAt(p, serve.at) !== undefined);
        for (const pair of OVERLAP_PAIRS) {
          const a = onCourt.find((p) => courtPositionAt(p, serve.at) === pair.a);
          const b = onCourt.find((p) => courtPositionAt(p, serve.at) === pair.b);
          expect(a && b, `${scene.id}: positions ${pair.a}/${pair.b} @${serve.at}ms`).toBeTruthy();
          if (!a || !b) continue;
          expect(isInOrder(pair, positionAt(a, serve.at), positionAt(b, serve.at)), `${scene.id}: ${pair.a} vs ${pair.b} (${pair.kind}) @${serve.at}ms`).toBe(true);
        }
      }
    }
  });
});
