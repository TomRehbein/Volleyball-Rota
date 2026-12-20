import type { Point } from "../model/types";

/** Named spots shared by all systems, so the same idea always lands on the same coordinates. */
export const SPOT = {
  // Behind the endline
  serveLeft: { x: 20, y: 110 },
  serveMiddle: { x: 50, y: 110 },
  serveRight: { x: 80, y: 110 },
  /** Where the opponent serves from (outside the visible area). */
  opponentServe: { x: 50, y: -120 },

  // At the net (block / base positions of the front row)
  netLeft: { x: 20, y: 5 },
  netMiddle: { x: 50, y: 5 },
  netRight: { x: 80, y: 5 },

  // Back court base positions (defense)
  backLeft: { x: 20, y: 70 },
  backMiddle: { x: 50, y: 75 },
  backRight: { x: 80, y: 70 },

  // Serve receive (three-player line)
  receiveLeft: { x: 20, y: 75 },
  receiveMiddle: { x: 50, y: 80 },
  receiveRight: { x: 80, y: 75 },

  /** Where the setter sets from, between positions 2 and 3. */
  setterTarget: { x: 65, y: 15 },

  // Attack approach: start and take-off
  approachLeft: { x: 5, y: 40 },
  approachMiddle: { x: 50, y: 40 },
  approachRight: { x: 95, y: 40 },
  attackLeft: { x: 10, y: 10 },
  attackRight: { x: 90, y: 5 },
  quickMiddle: { x: 50, y: 10 },

  // Attack coverage around an attack on position 4
  coverLeftBack: { x: 10, y: 40 },
  coverLeftInside: { x: 35, y: 35 },
  coverLeftNet: { x: 40, y: 10 },
  coverDeep: { x: 55, y: 80 },
  coverRightNet: { x: 75, y: 20 },
  coverRight: { x: 80, y: 50 },

  // Block (hands just above the net) and defense ("Mitte hinten": libero deep in the middle)
  blockLeft: { x: 12, y: 3 },
  blockMiddleLeft: { x: 21, y: 3 },
  blockMiddle: { x: 50, y: 3 },
  blockMiddleRight: { x: 79, y: 3 },
  blockRight: { x: 88, y: 3 },
  offBlockerLeft: { x: 28, y: 15.33 },
  offBlockerRight: { x: 72, y: 15.33 },
  quickDefenseLeft: { x: 20, y: 16 },
  quickDefenseRight: { x: 80, y: 16 },
  blockRetreatLeft: { x: 15, y: 35 },
  blockRetreatRight: { x: 85, y: 35 },
  defenseLineLeft: { x: 12, y: 62 },
  defenseLineRight: { x: 88, y: 62 },
  defenseCrossLeft: { x: 15, y: 68 },
  defenseCrossRight: { x: 82, y: 70 },
  defenseDeep: { x: 50, y: 88 },
} as const satisfies Record<string, Point>;

/**
 * Rally beats in ms from scene start. Flight times follow real play:
 * serve ≈ 1.4 s, pass to the setter ≈ 1.1 s, high set ≈ 1.1 s, spike ≈ 0.4 s.
 */
export const BEAT = {
  serve: 1000,
  pass: 2400,
  set: 3500,
  attack: 4600,
  land: 5000,
} as const;

/** Defense beats: the opponent sets and attacks, we dig, set and counter-attack. */
export const DEFENSE_BEAT = {
  opponentSet: 600,
  opponentAttack: 1700,
  /** Blockers have landed and immediately back off the net into their approach start. */
  blockLanded: 1900,
  dig: 2150,
  set: 3300,
  attack: 4400,
  land: 4800,
} as const;

/** Where the opponent sets from and hits from (their side of the net, seen from our court). */
export const OPPONENT = {
  setter: { x: 62, y: -12 },
  attackOutside: { x: 88, y: -4 },
  attackMiddle: { x: 50, y: -3 },
  attackOpposite: { x: 12, y: -4 },
} as const satisfies Record<string, Point>;

/** Where the ball goes after our serve and after our attack (outside the visible area). */
export const LANDING = {
  serve: { x: 50, y: -50 },
  attack: { x: 10, y: -100 },
} as const satisfies Record<string, Point>;

/** Serve flight time: our serve lands on the other side after this long. */
export const SERVE_FLIGHT_MS = 1400;
