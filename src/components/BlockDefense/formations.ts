import type { GameSystem, Point, Scene } from "../../model/types";
import { OPPONENT, SPOT } from "../../systems/spots";
import { resolveMove } from "../../systems/defineScene";

export const ATTACKS = {
  Außen: OPPONENT.attackOutside,
  Mitte: OPPONENT.attackMiddle,
  Diagonal: OPPONENT.attackOpposite,
};
export type Attack = keyof typeof ATTACKS;

// Use the actual base after the switch, including any libero substitution.
const base = (scene: Scene) => scene.players.map((p) => p.moves.at(-1)?.to ?? p.start);

export const formationKey = (system: GameSystem, scene: Scene, attack: Attack) => {
  const lineup = scene.players.map((p) => [p.position, p.role]);
  return "volleyball-rota:block:" + JSON.stringify([system.id, scene.group, lineup, base(scene), attack]);
};

export const preset = (scene: Scene, attack: Attack): Point[] =>
  base(scene).map(({ x, y }) => {
    const middle = x === 50;
    if (y < 20) {
      if (middle) return { x: { Außen: 76, Mitte: 50, Diagonal: 24 }[attack], y: 5 };
      if (x > 50) return attack === "Außen" ? { x: 88, y: 5 } : SPOT.offBlockerRight;
      return attack === "Diagonal" ? { x: 12, y: 5 } : SPOT.offBlockerLeft;
    }
    if (middle) {
      const offset = { Außen: 1, Mitte: 0, Diagonal: -1 }[attack];
      return y < 50 ? { x: 50 + offset * 16, y: 35 } : { x: 50 + offset * 6, y: 88 };
    }
    if (attack === "Mitte") return { x, y: 65 };
    if (x > 50) return attack === "Außen" ? SPOT.defenseLineRight : SPOT.defenseCrossRight;
    return attack === "Diagonal" ? SPOT.defenseLineLeft : SPOT.defenseCrossLeft;
  });

export const validFormation = (points: unknown): points is Point[] =>
  Array.isArray(points) && points.length === 6 && points.every((p, i) =>
    Number.isFinite(p?.x) && Number.isFinite(p?.y) &&
    p.x >= 0 && p.x <= 100 && p.y >= 0 && p.y <= 100 &&
    points.slice(0, i).every((q) => Math.hypot(p.x - q.x, p.y - q.y) >= 11)
  );

export function blockScene(scene: Scene, attack: Attack, targets: Point[]): Scene {
  const starts = base(scene);
  const players = scene.players.map((player, i) => {
    const start = starts[i]!;
    const to = targets[i]!;
    const moves = start.x === to.x && start.y === to.y ? [] : [resolveMove(start, { at: 400, to, pace: "sprint" })];
    return { ...player, start, moves };
  });
  const hit = Math.max(1500, ...players.map((p) => 400 + (p.moves[0]?.duration ?? 0)));
  return {
    id: scene.id + "-" + attack, group: scene.group, phase: "defense", players,
    title: "Blockabwehr gegen " + attack,
    contacts: [
      { action: "set", at: hit - 1100, point: OPPONENT.setter },
      { action: "attack", at: hit, point: ATTACKS[attack] },
    ],
  };
}
