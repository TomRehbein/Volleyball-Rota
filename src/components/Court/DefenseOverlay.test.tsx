import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import { ALL_SYSTEMS } from "../../systems";
import { positionAt } from "../../engine/positionAt";
import type { Point, Scene } from "../../model/types";
import { DefenseOverlay, defenseAreas } from "./DefenseOverlay";

const renderAt = (scene: Scene, t: number) =>
  renderToStaticMarkup(
    <svg>
      <DefenseOverlay scene={scene} timeline={{ getTime: () => t, subscribe: () => () => {} }} />
    </svg>,
  );

// The diagonal and line areas bend around the deep six.
const contains = (points: string, point: Point, mirror: boolean) => {
  const x = mirror ? 100 - point.x : point.x;
  const y = point.y;
  const vertices = points.split(" ").map((pair) => pair.split(",").map(Number));
  let inside = false;
  for (const [i, [a = 0, b = 0]] of vertices.entries()) {
    const [c = 0, d = 0] = vertices[(i + 1) % vertices.length]!;
    if ((c - a) * (y - b) === (d - b) * (x - a) &&
        x >= Math.min(a, c) && x <= Math.max(a, c) && y >= Math.min(b, d) && y <= Math.max(b, d)) return true;
    if ((b > y) !== (d > y) && x < a + (c - a) * (y - b) / (d - b)) inside = !inside;
  }
  return inside;
};

for (const system of ALL_SYSTEMS) {
  it(`assigns floor defenders only through the dig in ${system.id} ${JSON.stringify(system.selected ?? {})}`, () => {
    for (const scene of system.scenes) {
      const defense = defenseAreas(scene);
      if (scene.phase !== "defense") {
        expect(defense).toBeUndefined();
        continue;
      }
      const attack = scene.contacts?.find((c) => c.action === "attack");
      const dig = scene.contacts?.find((c) => c.action === "dig");
      if (!defense || !attack || !dig) throw new Error(scene.id);
      const { areas, mirror } = defense;
      // Include both corners and check that no other area claims the back line.
      for (let x = 0; x <= 100; x++) {
        const owners = areas.filter((a) => contains(a.points, { x, y: 100 }, mirror)).map((a) => a.position);
        if (system.selected?.abwehr === "kurze-6") {
          expect(owners).toEqual(x === 50 ? [5, 1] : [x < 50 ? 5 : 1]);
        } else {
          expect(owners).toContain(6);
          if (x > 0 && x < 100) expect(owners).toEqual([6]);
        }
      }
      if (system.selected?.abwehr !== "kurze-6") {
        const owners = (x: number, y: number) =>
          areas.filter((area) => contains(area.points, { x, y }, mirror)).map((area) => area.position);
        const split = attack.point.x === 50 ? 50 : attack.point.x > 50 ? 62 : 38;
        expect(owners(split - 2, 66)).toEqual([5]);
        expect(owners(split + 2, 66)).toEqual([1]);
        expect(owners(split, 70)).toEqual([6]);
        expect(owners(20, 20)).toEqual([attack.point.x < 50 ? 2 : 4]);
        expect(owners(80, 20)).toEqual([attack.point.x > 50 ? 4 : 2]);
      }
      const markup = renderAt(scene, attack.at);
      if (system.id === "5-1-libero" && system.selected?.libero !== "5") {
        expect(markup).toContain(">A 5</text>");
        expect(markup).toContain(system.selected?.libero === "6" ? ">L 6</text>" : ">M 6</text>");
      } else if (system.id === "5-1-libero" || system.id === "6-2") {
        expect(markup).toContain(">L 5</text>");
        expect(markup).toContain(">A 6</text>");
      }
      expect(markup.match(/<polygon/g)).toHaveLength(scene.id === "abwehr-mitte" ? 5 : 4);
      expect(renderAt(scene, dig.at)).toBe(markup);
      expect(renderAt(scene, dig.at + 1)).not.toContain("<polygon");
      for (const [i, player] of scene.players.entries()) {
        const spot = positionAt(player, attack.at);
        const area = areas.find((a) => a.position === player.position);
        if (spot.y < 10) {
          expect(area).toBeUndefined();
          continue;
        }
        if (!area) throw new Error(`Missing defender on ${player.position}`);
        if (player.position === 4 || player.position === 2) {
          expect(spot.y).toBeGreaterThanOrEqual(15);
          expect(spot.y).toBeLessThanOrEqual(16);
        }
        expect(contains(area.points, spot, mirror)).toBe(true);
        if (dig.player === i) expect(contains(area.points, dig.point, mirror)).toBe(true);
      }
    }
  });
}
