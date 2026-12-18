import type { CourtPosition, Point, Receivers, Scene, VariantSelection } from "../model/types";
import { defineScene, type PlayerSpec } from "./defineScene";
import { withVariants } from "./variants";
import { BEAT, DEFENSE_BEAT, LANDING, OPPONENT, SERVE_FLIGHT_MS, SPOT } from "./spots";

type Spots = Record<CourtPosition, Point>;

/** Where everyone stands at the opponent's serve; the setter on 3 always waits at the net. */
const RECEIVE: Record<string, Spots & { receivers: Receivers }> = {
  w: {
    receivers: [4, 6, 2, 5, 1],
    1: { x: 70, y: 78 },
    2: { x: 82, y: 42 },
    3: { x: 57, y: 8 },
    4: { x: 18, y: 42 },
    5: { x: 30, y: 78 },
    6: { x: 50, y: 52 },
  },
  "4er": {
    receivers: [4, 5, 6, 1],
    1: { x: 80, y: 68 },
    2: { x: 88, y: 12 },
    3: { x: 57, y: 8 },
    4: { x: 15, y: 45 },
    5: { x: 30, y: 75 },
    6: { x: 55, y: 78 },
  },
  "3er": {
    receivers: [5, 6, 1],
    1: SPOT.receiveRight,
    2: { x: 95, y: 33 },
    3: { x: 57, y: 8 },
    4: { x: 8, y: 33 },
    5: SPOT.receiveLeft,
    6: SPOT.receiveMiddle,
  },
};

const FRONT_ROW = { 2: SPOT.netRight, 3: SPOT.netMiddle, 4: SPOT.netLeft } as const;

/** Base positions while the opponent has the ball: "lange 6" stays deep, "kurze 6" waits behind the block. */
const BASE: Record<string, Spots> = {
  "lange-6": { ...FRONT_ROW, 1: SPOT.backRight, 5: SPOT.backLeft, 6: SPOT.backMiddle },
  "kurze-6": { ...FRONT_ROW, 1: { x: 80, y: 75 }, 5: { x: 20, y: 75 }, 6: { x: 50, y: 40 } },
};

const spotsFor = <T extends Spots>(spots: Record<string, T>, id: string | undefined): T => {
  const found = id === undefined ? undefined : spots[id];
  if (!found) throw new Error(`6-0: unknown variant "${id}"`);
  return found;
};

/** Our serve: the server runs in, everyone else already waits on the base positions. */
const serveScene = (base: Spots): Scene =>
  defineScene({
    id: "jede-rotation-serve",
    title: "Jede Rotation - Aufschlag",
    group: "Jede Rotation",
    phase: "serve",
    players: [
      {
        role: "U", position: 1, start: SPOT.serveRight,
        moves: [
          { to: base[1], at: BEAT.serve + 700, pace: "sprint" },
        ],
      },
      { role: "U", position: 2, start: base[2] },
      { role: "U", position: 3, start: base[3] },
      { role: "U", position: 4, start: base[4] },
      { role: "U", position: 5, start: base[5] },
      { role: "U", position: 6, start: base[6] },
    ],
    ball: [
      { action: "serve", at: BEAT.serve, by: 1 },
      { action: "land", at: BEAT.serve + SERVE_FLIGHT_MS, point: LANDING.serve },
    ],
  });

/** Serve receive: 6 passes, whoever is on 3 sets, 4 attacks, 2 fakes on the right, the rest covers. */
const receiveScene = (start: Spots & { receivers: Receivers }, base: Spots): Scene =>
  defineScene({
    id: "jede-rotation-receive",
    title: "Jede Rotation - Annahme",
    group: "Jede Rotation",
    phase: "receive",
    receivers: start.receivers,
    players: [
      {
        role: "U", position: 1, start: start[1],
        moves: [
          { to: SPOT.coverDeep, at: BEAT.set, pace: "run", kind: "cover" },
          { to: base[1], at: BEAT.attack + 200, pace: "run", kind: "return" },
        ],
      },
      {
        role: "U", position: 2, start: start[2],
        moves: [
          { to: SPOT.approachRight, at: BEAT.serve + 700, pace: "jog" },
          { to: { x: 90, y: 10 }, at: BEAT.set, pace: "sprint", kind: "approach" },
          { to: SPOT.coverRightNet, at: BEAT.set + 900, pace: "sprint", kind: "cover" },
          { to: base[2], at: BEAT.land + 100, pace: "run", kind: "return" },
        ],
      },
      {
        role: "U", position: 3, start: start[3],
        moves: [
          { to: SPOT.setterTarget, at: BEAT.serve + 300, pace: "jog" },
          { to: SPOT.coverLeftNet, arrive: BEAT.attack, pace: "sprint", kind: "cover" },
          { to: base[3], at: BEAT.attack + 200, pace: "run", kind: "return" },
        ],
      },
      {
        role: "U", position: 4, start: start[4],
        moves: [
          { to: SPOT.approachLeft, at: BEAT.serve + 700, pace: "jog" },
          { to: SPOT.attackLeft, arrive: BEAT.attack, pace: "run", kind: "approach" },
          { to: base[4], at: BEAT.attack + 200, pace: "run", kind: "return" },
        ],
      },
      {
        role: "U", position: 5, start: start[5],
        moves: [
          { to: { x: 14, y: 48 }, at: BEAT.set, pace: "sprint", kind: "cover" },
          { to: base[5], at: BEAT.attack + 200, pace: "run", kind: "return" },
        ],
      },
      {
        role: "U", position: 6, start: start[6],
        moves: [
          { to: SPOT.coverLeftInside, at: BEAT.set, pace: "sprint", kind: "cover" },
          { to: base[6], at: BEAT.attack + 200, pace: "run", kind: "return" },
        ],
      },
    ],
    ball: [
      { action: "serve", at: BEAT.serve, point: SPOT.opponentServe },
      { action: "pass", at: BEAT.pass, by: 6 },
      { action: "set", at: BEAT.set, by: 3 },
      { action: "attack", at: BEAT.attack, by: 4 },
      { action: "land", at: BEAT.land, point: LANDING.attack },
    ],
  });

type BackRow = Pick<Record<CourtPosition, PlayerSpec>, 1 | 5 | 6>;

interface DefenseSpec {
  id: string;
  title: string;
  group: string;
  base: Spots;
  /** Back row: defense spot, then coverage of the counter-attack, then back to base. */
  backRow: BackRow;
  dig: { at: number; by: CourtPosition };
}

/**
 * Opponent attacks over their outside (our right): 2 and 3 block, 4 drops off the net.
 * The blockers leave the net as soon as they land; whoever is on 3 sets and 4 counter-attacks.
 */
const defenseScene = ({ id, title, group, base, backRow, dig }: DefenseSpec): Scene =>
  defineScene({
    id,
    title,
    group,
    phase: "defense",
    players: [
      backRow[1],
      {
        role: "U", position: 2, start: base[2],
        moves: [
          { to: SPOT.blockRight, arrive: DEFENSE_BEAT.opponentAttack - 50, pace: "walk" },
          { to: SPOT.offBlockerRight, at: DEFENSE_BEAT.blockLanded, pace: "run" },
          { to: { x: 78, y: 28 }, arrive: DEFENSE_BEAT.attack, pace: "jog", kind: "cover" },
          { to: base[2], at: DEFENSE_BEAT.land, pace: "run", kind: "return" },
        ],
      },
      {
        role: "U", position: 3, start: base[3],
        moves: [
          { to: SPOT.blockMiddleRight, arrive: DEFENSE_BEAT.opponentAttack - 50, pace: "sprint" },
          { to: SPOT.setterTarget, at: DEFENSE_BEAT.blockLanded, pace: "run" },
          { to: SPOT.coverLeftNet, arrive: DEFENSE_BEAT.attack, pace: "sprint", kind: "cover" },
          { to: base[3], at: DEFENSE_BEAT.land + 300, pace: "run", kind: "return" },
        ],
      },
      {
        role: "U", position: 4, start: base[4],
        moves: [
          { to: SPOT.offBlockerLeft, arrive: DEFENSE_BEAT.opponentAttack - 100, pace: "run" },
          { to: SPOT.approachLeft, at: dig.at, pace: "jog" },
          { to: SPOT.attackLeft, arrive: DEFENSE_BEAT.attack, pace: "run", ease: "in", kind: "approach" },
          { to: base[4], at: DEFENSE_BEAT.land, pace: "run", kind: "return" },
        ],
      },
      backRow[5],
      backRow[6],
    ],
    ball: [
      { action: "set", at: DEFENSE_BEAT.opponentSet, point: OPPONENT.setter },
      { action: "attack", at: DEFENSE_BEAT.opponentAttack, point: OPPONENT.attackOutside },
      { action: "dig", at: dig.at, by: dig.by },
      { action: "set", at: DEFENSE_BEAT.set, by: 3 },
      { action: "attack", at: DEFENSE_BEAT.attack, by: 4 },
      { action: "land", at: DEFENSE_BEAT.land, point: LANDING.attack },
    ],
  });

/** Moves of a back-row player: into the defense spot, then the given counter-attack moves, finally back to base. */
const backRowPlayer = (position: 1 | 5 | 6, base: Spots, defense: Point, ...moves: NonNullable<PlayerSpec["moves"]>): PlayerSpec => ({
  role: "U", position, start: base[position],
  moves: [
    { to: defense, arrive: DEFENSE_BEAT.opponentAttack - 100, pace: "jog" },
    ...moves,
    { to: base[position], at: DEFENSE_BEAT.land, pace: "run", kind: "return" },
  ],
});

/** A tip over the block takes longer than a spike. */
const TIP_DIG = DEFENSE_BEAT.opponentAttack + 950;
const BEHIND_BLOCK: Point = { x: 72, y: 30 };

/** "Lange 6": 6 stays deep, 5 and 1 defend cross and line; a tip behind the block must be run down by 1. */
const longSixDefense = (base: Spots): Scene[] => [
  defenseScene({
    id: "abwehr-aussen",
    title: "Abwehr - Angriff über Außen",
    group: "Abwehr Außen",
    base,
    backRow: {
      1: backRowPlayer(1, base, SPOT.defenseLineRight, { to: SPOT.coverDeep, arrive: DEFENSE_BEAT.attack, pace: "jog", kind: "cover" }),
      5: backRowPlayer(5, base, SPOT.defenseCrossLeft, { to: SPOT.coverLeftBack, arrive: DEFENSE_BEAT.attack, pace: "run", kind: "cover" }),
      6: backRowPlayer(6, base, { x: 58, y: 88 }, { to: SPOT.coverLeftInside, arrive: DEFENSE_BEAT.attack, pace: "sprint", kind: "cover" }),
    },
    dig: { at: DEFENSE_BEAT.dig, by: 5 },
  }),
  defenseScene({
    id: "abwehr-finte",
    title: "Abwehr - Finte hinter den Block",
    group: "Abwehr Finte",
    base,
    backRow: {
      1: backRowPlayer(
        1, base, SPOT.defenseLineRight,
        { to: { x: 76, y: 36 }, at: DEFENSE_BEAT.opponentAttack + 50, pace: "sprint" },
        { to: SPOT.coverDeep, arrive: DEFENSE_BEAT.attack, pace: "run", kind: "cover" },
      ),
      5: backRowPlayer(5, base, SPOT.defenseCrossLeft, { to: SPOT.coverLeftBack, arrive: DEFENSE_BEAT.attack, pace: "run", kind: "cover" }),
      6: backRowPlayer(6, base, { x: 58, y: 88 }, { to: SPOT.coverLeftInside, arrive: DEFENSE_BEAT.attack, pace: "sprint", kind: "cover" }),
    },
    dig: { at: TIP_DIG, by: 1 },
  }),
];

/** "Kurze 6": 6 waits behind the block for tips, 5 and 1 cover the deep court. */
const shortSixDefense = (base: Spots): Scene[] => {
  const backRow: BackRow = {
    1: backRowPlayer(1, base, { x: 86, y: 72 }, { to: SPOT.coverDeep, arrive: DEFENSE_BEAT.attack, pace: "jog", kind: "cover" }),
    5: backRowPlayer(5, base, { x: 20, y: 82 }, { to: SPOT.coverLeftBack, arrive: DEFENSE_BEAT.attack, pace: "run", kind: "cover" }),
    6: backRowPlayer(6, base, BEHIND_BLOCK, { to: SPOT.coverLeftInside, arrive: DEFENSE_BEAT.attack, pace: "run", kind: "cover" }),
  };
  return [
    defenseScene({
      id: "abwehr-aussen",
      title: "Abwehr - Angriff über Außen",
      group: "Abwehr Außen",
      base,
      backRow,
      dig: { at: DEFENSE_BEAT.dig, by: 5 },
    }),
    defenseScene({
      id: "abwehr-finte",
      title: "Abwehr - Finte hinter den Block",
      group: "Abwehr Finte",
      base,
      backRow,
      dig: { at: TIP_DIG, by: 6 },
    }),
  ];
};

const build = ({ annahme, abwehr }: VariantSelection): Scene[] => {
  const base = spotsFor(BASE, abwehr);
  return [
    serveScene(base),
    receiveScene(spotsFor(RECEIVE, annahme), base),
    ...(abwehr === "kurze-6" ? shortSixDefense(base) : longSixDefense(base)),
  ];
};

/** Beginners' system: no fixed setter, whoever is on 3 sets. Every rotation plays the same, so one scene per phase covers all six. */
export const sixZero = withVariants({
  id: "6-0",
  name: "6-0",
  description: "Kein fester Zuspieler: Wer auf 3 steht, spielt zu · Angriff über 4 · jede Rotation läuft gleich",
  variants: {
    annahme: [
      { id: "w", label: "W-Form", hint: "Fünf nehmen an, nur der Zuspieler auf 3 wartet am Netz" },
      { id: "4er", label: "4er", hint: "4 vorne links und das Hinterfeld nehmen an, 2 bleibt am Netz" },
      { id: "3er", label: "3er", hint: "Nur das Hinterfeld nimmt an, vorne wird angegriffen" },
    ],
    abwehr: [
      { id: "lange-6", label: "Lange 6", hint: "6 hinten sichert die Tiefe; eine Finte hinter den Block muss 1 erlaufen" },
      { id: "kurze-6", label: "Kurze 6", hint: "6 vorne wartet hinter dem Block auf Finten; 5 und 1 decken die Tiefe" },
    ],
  },
  build,
});
