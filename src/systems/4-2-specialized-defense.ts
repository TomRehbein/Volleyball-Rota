import type { Scene } from "../model/types";
import { defineScene, type MoveSpec } from "./defineScene";
import { DEFENSE_BEAT, LANDING, OPPONENT, SPOT } from "./spots";

/** The middle blocker always approaches for the quick after the dig and ties up the opponent's middle blocker. */
const QUICK_DECOY: MoveSpec = { to: SPOT.quickMiddle, arrive: DEFENSE_BEAT.set + 100, pace: "sprint", ease: "in", kind: "approach" };

/** The front-row setter sets from 2 and then covers the attack on 4 from inside. */
const FRONT_SETTER_SET_AND_COVER: readonly MoveSpec[] = [
  { to: SPOT.setterTarget, arrive: DEFENSE_BEAT.set, pace: "run" },
  { to: { x: 55, y: 24 }, arrive: DEFENSE_BEAT.attack, pace: "jog", kind: "cover" },
  { to: SPOT.netRight, at: DEFENSE_BEAT.land, pace: "run", kind: "return" },
];

/** The outside hitter on 4 attacks after the dig; without a diagonal hitter the counter-attack goes over the outside. */
const OUTSIDE_COUNTER: readonly MoveSpec[] = [
  { to: SPOT.attackLeft, arrive: DEFENSE_BEAT.attack, pace: "run", ease: "in", kind: "approach" },
  { to: SPOT.netLeft, at: DEFENSE_BEAT.land, pace: "run", kind: "return" },
];

/**
 * 4-2 specialized defense "Mitte hinten" (libero deep in the middle), numbered by defensive zone after the switch:
 * front left A, middle M, right S; back left A, middle L, right S.
 * Unlike the 5-1 the back-row setter stays in defense; the front-row setter blocks right and sets from 2.
 * Each scene runs block/defense → dig → set → counter-attack over 4 with coverage → back to base.
 */
export const fourTwoSpecializedDefense: Scene[] = [
  defineScene({
    id: "abwehr-aussen",
    title: "Abwehr - Angriff über Außen",
    group: "Abwehr Außen",
    phase: "defense",
    players: [
      {
        role: "S", position: 1, start: SPOT.backRight,
        moves: [
          { to: SPOT.defenseLineRight, arrive: DEFENSE_BEAT.opponentAttack - 100, pace: "jog" },
          { to: SPOT.coverDeep, arrive: DEFENSE_BEAT.attack, pace: "run", kind: "cover" },
          { to: SPOT.backRight, at: DEFENSE_BEAT.land, pace: "run", kind: "return" },
        ],
      },
      {
        role: "OH", position: 4, start: SPOT.netLeft,
        moves: [
          { to: SPOT.offBlockerLeft, arrive: DEFENSE_BEAT.opponentAttack - 100, pace: "run" },
          { to: SPOT.approachLeft, at: DEFENSE_BEAT.dig, pace: "jog" },
          ...OUTSIDE_COUNTER,
        ],
      },
      {
        role: "MB", position: 3, start: SPOT.netMiddle,
        moves: [
          { to: SPOT.blockMiddleRight, arrive: DEFENSE_BEAT.opponentAttack - 50, pace: "sprint" },
          { to: { x: 47, y: 27 }, at: DEFENSE_BEAT.blockLanded, pace: "sprint" },
          QUICK_DECOY,
          { to: SPOT.coverLeftNet, arrive: DEFENSE_BEAT.attack, pace: "jog", kind: "cover" },
          { to: SPOT.netMiddle, at: DEFENSE_BEAT.land + 300, pace: "run", kind: "return" },
        ],
      },
      {
        role: "S", position: 2, start: SPOT.netRight,
        moves: [
          { to: SPOT.blockRight, arrive: DEFENSE_BEAT.opponentAttack - 50, pace: "walk" },
          ...FRONT_SETTER_SET_AND_COVER,
        ],
      },
      {
        role: "OH", position: 5, start: SPOT.backLeft,
        moves: [
          { to: SPOT.defenseCrossLeft, arrive: DEFENSE_BEAT.opponentAttack - 100, pace: "walk" },
          { to: SPOT.coverLeftBack, arrive: DEFENSE_BEAT.attack, pace: "run", kind: "cover" },
          { to: SPOT.backLeft, at: DEFENSE_BEAT.land, pace: "run", kind: "return" },
        ],
      },
      {
        role: "L", position: 6, start: SPOT.backMiddle,
        moves: [
          { to: { x: 56, y: 88 }, arrive: DEFENSE_BEAT.opponentAttack - 100, pace: "jog" },
          { to: SPOT.coverLeftInside, arrive: DEFENSE_BEAT.attack, pace: "sprint", kind: "cover" },
          { to: SPOT.backMiddle, at: DEFENSE_BEAT.land, pace: "run", kind: "return" },
        ],
      },
    ],
    ball: [
      { action: "set", at: DEFENSE_BEAT.opponentSet, point: OPPONENT.setter },
      { action: "attack", at: DEFENSE_BEAT.opponentAttack, point: OPPONENT.attackOutside },
      { action: "dig", at: DEFENSE_BEAT.dig, by: 5 },
      { action: "set", at: DEFENSE_BEAT.set, by: 2 },
      { action: "attack", at: DEFENSE_BEAT.attack, by: 4 },
      { action: "land", at: DEFENSE_BEAT.land, point: LANDING.attack },
    ],
  }),
  defineScene({
    id: "abwehr-mitte",
    title: "Abwehr - Angriff über die Mitte",
    group: "Abwehr Mitte",
    phase: "defense",
    players: [
      {
        role: "S", position: 1, start: SPOT.backRight,
        moves: [
          { to: SPOT.defenseLineRight, arrive: DEFENSE_BEAT.opponentAttack - 100, pace: "jog" },
          { to: SPOT.coverDeep, arrive: DEFENSE_BEAT.attack, pace: "run", kind: "cover" },
          { to: SPOT.backRight, at: DEFENSE_BEAT.land, pace: "run", kind: "return" },
        ],
      },
      {
        role: "OH", position: 4, start: SPOT.netLeft,
        moves: [
          { to: SPOT.quickDefenseLeft, arrive: DEFENSE_BEAT.opponentAttack - 100, pace: "run" },
          { to: SPOT.approachLeft, at: DEFENSE_BEAT.dig, pace: "jog" },
          ...OUTSIDE_COUNTER,
        ],
      },
      {
        role: "MB", position: 3, start: SPOT.netMiddle,
        moves: [
          { to: SPOT.blockMiddle, arrive: DEFENSE_BEAT.opponentAttack - 50, pace: "walk" },
          { to: { x: 50, y: 32 }, at: DEFENSE_BEAT.blockLanded, pace: "sprint" },
          QUICK_DECOY,
          { to: SPOT.coverLeftNet, arrive: DEFENSE_BEAT.attack, pace: "jog", kind: "cover" },
          { to: SPOT.netMiddle, at: DEFENSE_BEAT.land + 300, pace: "run", kind: "return" },
        ],
      },
      {
        role: "S", position: 2, start: SPOT.netRight,
        moves: [
          { to: SPOT.quickDefenseRight, arrive: DEFENSE_BEAT.opponentAttack - 100, pace: "run" },
          ...FRONT_SETTER_SET_AND_COVER,
        ],
      },
      {
        role: "OH", position: 5, start: SPOT.backLeft,
        moves: [
          { to: SPOT.defenseCrossLeft, arrive: DEFENSE_BEAT.opponentAttack - 100, pace: "walk" },
          { to: SPOT.coverLeftBack, arrive: DEFENSE_BEAT.attack, pace: "run", kind: "cover" },
          { to: SPOT.backLeft, at: DEFENSE_BEAT.land, pace: "run", kind: "return" },
        ],
      },
      {
        role: "L", position: 6, start: SPOT.backMiddle,
        moves: [
          { to: SPOT.defenseDeep, arrive: DEFENSE_BEAT.opponentAttack - 100, pace: "walk" },
          { to: SPOT.coverLeftInside, arrive: DEFENSE_BEAT.attack, pace: "sprint", kind: "cover" },
          { to: SPOT.backMiddle, at: DEFENSE_BEAT.land, pace: "run", kind: "return" },
        ],
      },
    ],
    ball: [
      { action: "set", at: DEFENSE_BEAT.opponentSet, point: OPPONENT.setter },
      { action: "attack", at: DEFENSE_BEAT.opponentAttack, point: OPPONENT.attackMiddle },
      { action: "dig", at: DEFENSE_BEAT.dig, by: 6 },
      { action: "set", at: DEFENSE_BEAT.set, by: 2 },
      { action: "attack", at: DEFENSE_BEAT.attack, by: 4 },
      { action: "land", at: DEFENSE_BEAT.land, point: LANDING.attack },
    ],
  }),
  defineScene({
    id: "abwehr-diagonal",
    title: "Abwehr - Angriff über Diagonal",
    group: "Abwehr Diagonal",
    phase: "defense",
    players: [
      {
        role: "S", position: 1, start: SPOT.backRight,
        moves: [
          { to: SPOT.defenseCrossRight, arrive: DEFENSE_BEAT.opponentAttack - 100, pace: "walk" },
          { to: SPOT.coverDeep, arrive: DEFENSE_BEAT.attack, pace: "run", kind: "cover" },
          { to: SPOT.backRight, at: DEFENSE_BEAT.land, pace: "run", kind: "return" },
        ],
      },
      {
        role: "OH", position: 4, start: SPOT.netLeft,
        moves: [
          { to: SPOT.blockLeft, arrive: DEFENSE_BEAT.opponentAttack - 50, pace: "walk" },
          { to: SPOT.approachLeft, at: DEFENSE_BEAT.blockLanded, pace: "run" },
          ...OUTSIDE_COUNTER,
        ],
      },
      {
        role: "MB", position: 3, start: SPOT.netMiddle,
        moves: [
          { to: SPOT.blockMiddleLeft, arrive: DEFENSE_BEAT.opponentAttack - 50, pace: "sprint" },
          { to: { x: 42, y: 30 }, at: DEFENSE_BEAT.blockLanded, pace: "sprint" },
          QUICK_DECOY,
          { to: SPOT.coverLeftNet, arrive: DEFENSE_BEAT.attack, pace: "jog", kind: "cover" },
          { to: SPOT.netMiddle, at: DEFENSE_BEAT.land + 300, pace: "run", kind: "return" },
        ],
      },
      {
        role: "S", position: 2, start: SPOT.netRight,
        moves: [
          { to: SPOT.offBlockerRight, arrive: DEFENSE_BEAT.opponentAttack - 100, pace: "run" },
          ...FRONT_SETTER_SET_AND_COVER,
        ],
      },
      {
        role: "OH", position: 5, start: SPOT.backLeft,
        moves: [
          { to: SPOT.defenseLineLeft, arrive: DEFENSE_BEAT.opponentAttack - 100, pace: "walk" },
          { to: SPOT.coverLeftBack, arrive: DEFENSE_BEAT.attack, pace: "run", kind: "cover" },
          { to: SPOT.backLeft, at: DEFENSE_BEAT.land, pace: "run", kind: "return" },
        ],
      },
      {
        role: "L", position: 6, start: SPOT.backMiddle,
        moves: [
          { to: { x: 44, y: 88 }, arrive: DEFENSE_BEAT.opponentAttack - 100, pace: "jog" },
          { to: SPOT.coverLeftInside, arrive: DEFENSE_BEAT.attack, pace: "sprint", kind: "cover" },
          { to: SPOT.backMiddle, at: DEFENSE_BEAT.land, pace: "run", kind: "return" },
        ],
      },
    ],
    ball: [
      { action: "set", at: DEFENSE_BEAT.opponentSet, point: OPPONENT.setter },
      { action: "attack", at: DEFENSE_BEAT.opponentAttack, point: OPPONENT.attackOpposite },
      { action: "dig", at: DEFENSE_BEAT.dig, by: 5 },
      { action: "set", at: DEFENSE_BEAT.set, by: 2 },
      { action: "attack", at: DEFENSE_BEAT.attack, by: 4 },
      { action: "land", at: DEFENSE_BEAT.land, point: LANDING.attack },
    ],
  }),
];
