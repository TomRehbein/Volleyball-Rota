import { expect, it } from "vitest";
import { positionAt, sceneDuration } from "../../engine/positionAt";
import { ALL_SYSTEMS, getSystem } from "../../systems";
import { blockScene, formationKey, preset, validFormation, type Attack } from "./formations";

const attacks: Attack[] = ["Außen", "Mitte", "Diagonal"];

it("keeps all six players in their rotation and reaches each formation at the hit", () => {
  for (const system of ALL_SYSTEMS) {
    for (const rotation of system.scenes.filter((s) => s.phase === "serve" || s.phase === "receive")) {
      for (const attack of attacks) {
        const points = preset(rotation, attack);
        expect(validFormation(points)).toBe(true);
        const scene = blockScene(rotation, attack, points);
        const hit = scene.contacts![1]!.at;
        expect(sceneDuration(scene)).toBe(hit);
        scene.players.forEach((p, i) => {
          expect(p.role).toBe(rotation.players[i]!.role);
          expect(p.position).toBe(rotation.players[i]!.position);
          expect(positionAt(p, hit).x).toBeCloseTo(points[i]!.x);
          expect(positionAt(p, hit).y).toBeCloseTo(points[i]!.y);
        });
        expect(points.filter((p) => p.y < 10)).toHaveLength(attack === "Mitte" ? 1 : 2);
      }
    }
  }
});

it("separates attack directions, rotations and libero substitutions", () => {
  const system = getSystem("5-1-libero")!;
  const key = (id: string, attack: Attack = "Außen") =>
    formationKey(system, system.scenes.find((s) => s.id === id)!, attack);
  expect(key("s-auf-1-serve")).toBe(key("s-auf-1-receive"));
  expect(key("s-auf-1-serve")).not.toBe(key("s-auf-1-serve", "Mitte"));
  expect(key("s-auf-1-serve")).not.toBe(key("s-auf-2-serve"));
  expect(key("s-auf-5-serve")).not.toBe(key("s-auf-5-receive"));
});

it("rejects incomplete, overlapping or out-of-bounds positions", () => {
  const points = preset(getSystem("4-2-basic")!.scenes.find((s) => s.phase === "serve")!, "Mitte");
  expect(validFormation(points.slice(1))).toBe(false);
  for (const point of [null, points[1], { x: 101, y: 30 }, { x: NaN, y: 20 }]) {
    expect(validFormation([point, ...points.slice(1)])).toBe(false);
  }
});
