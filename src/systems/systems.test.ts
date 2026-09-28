import { describe, it, expect } from "vitest";
import { SYSTEMS, DEFAULT_SYSTEM_ID, getSystem } from "./index";
import { positionAt, sceneDuration } from "../engine/positionAt";

const SAMPLE_STEP_MS = 50;
/** Loose plausibility box for players: bench at x = -30, server behind the endline up to y = 110. */
const PLAYER_BOUNDS = { minX: -30, maxX: 110, minY: -10, maxY: 120 };

const tracksOf = (system: (typeof SYSTEMS)[number]) =>
  system.scenes.flatMap((scene) => [
    ...scene.players.map((player, i) => ({ label: `${system.id}/${scene.id}/player#${i}`, track: player })),
    ...(scene.ball ? [{ label: `${system.id}/${scene.id}/ball`, track: scene.ball }] : []),
  ]);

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

describe.each(SYSTEMS.map((s) => [s.id, s] as const))("system %s", (_id, system) => {
  it("has at least one scene", () => {
    expect(system.scenes.length).toBeGreaterThan(0);
  });

  it("has unique, URL-safe scene ids", () => {
    const ids = system.scenes.map((s) => s.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of ids) expect(id).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
  });

  it("has exactly 6 players on positions 1–6 in every non-rotation scene", () => {
    for (const scene of system.scenes.filter((s) => s.phase !== "rotation")) {
      const positions = scene.players.map((p) => p.position).sort();
      expect(positions, scene.id).toEqual([1, 2, 3, 4, 5, 6]);
    }
  });

  it("has a non-empty group per scene and unique group+phase pairs", () => {
    for (const scene of system.scenes) expect(scene.group.trim(), scene.id).not.toBe("");
    const keys = system.scenes.map((s) => `${s.group}|${s.phase}`);
    expect(new Set(keys).size).toBe(keys.length);
  });

  it("has valid move timings", () => {
    for (const { label, track } of tracksOf(system)) {
      for (const move of track.moves) {
        expect(move.duration, label).toBeGreaterThan(0);
        expect(move.at, label).toBeGreaterThanOrEqual(0);
      }
    }
  });

  it("lets the serving team start on its target spots (only the server moves)", () => {
    for (const scene of system.scenes.filter((s) => s.phase === "serve")) {
      for (const player of scene.players.filter((p) => p.position !== 1)) {
        expect(player.moves, `${scene.id} position ${player.position}`).toEqual([]);
      }
    }
  });

  it("has no moves that go nowhere", () => {
    for (const { label, track } of tracksOf(system)) {
      track.moves.forEach((move, i) => {
        const from = positionAt(track, move.at);
        const interrupts = track.moves.some((other, j) => j !== i && other.at < move.at && other.at + other.duration > move.at);
        const noop = from.x === move.to.x && from.y === move.to.y && !interrupts;
        expect(noop, `${label} move#${i}`).toBe(false);
      });
    }
  });

  it("keeps players within plausible coordinates", () => {
    for (const scene of system.scenes) {
      const end = sceneDuration(scene);
      scene.players.forEach((player, i) => {
        for (let t = 0; t <= end; t += SAMPLE_STEP_MS) {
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
});
