import type { GameSystem } from "../model/types";
import { defineScene, type MoveSpec } from "./defineScene";
import { withFullRotation } from "./fullRotation";
import { BEAT, LANDING, SPOT } from "./spots";
import { FOUR_TWO_SPECIALIZED_SERVE } from "./4-2-specialized-serve";
import { fourTwoSpecializedDefense } from "./4-2-specialized-defense";

/** Where the middle blocker starts the quick approach on 3. */
const MIDDLE_APPROACH = { x: 50, y: 35 } as const;

/** The outside hitter attacks on 4 after the set, then takes the left net base spot. */
const OUTSIDE_ATTACK: readonly MoveSpec[] = [
  { to: SPOT.attackLeft, arrive: BEAT.attack, pace: "run", kind: "approach" },
  { to: SPOT.netLeft, at: BEAT.attack + 200, pace: "run", kind: "return" },
];

/** The middle blocker fakes the quick on 3, covers the attack on 4 at the net and takes the middle. */
const MIDDLE_DECOY: readonly MoveSpec[] = [
  { to: SPOT.quickMiddle, arrive: BEAT.set + 100, pace: "sprint", ease: "in", kind: "approach" },
  { to: SPOT.coverLeftNet, arrive: BEAT.attack, pace: "jog", kind: "cover" },
  { to: SPOT.netMiddle, at: BEAT.land + 300, pace: "run", kind: "return" },
];

/** The front-row setter covers the attack on 4 from inside and goes back to the right net spot. */
const SETTER_COVER: readonly MoveSpec[] = [
  { to: { x: 55, y: 24 }, arrive: BEAT.attack, pace: "jog", kind: "cover" },
  { to: SPOT.netRight, at: BEAT.land, pace: "run", kind: "return" },
];

/**
 * Like 4-2 specialized, but the front row switches right in serve receive:
 * the outside hitter attacks on 4 and the middle blocker on 3 from the first rally on.
 */
export const fourTwoSpecializedV2: GameSystem = withFullRotation({
  id: "4-2-specialized-v2",
  name: "4-2 · Spezialisiert v2",
  description: "Wie Spezialisiert, aber schon in der Annahme: Außen greift über 4 an, Mitte über 3 · Zuspiel von 2",
  scenes: [
    FOUR_TWO_SPECIALIZED_SERVE.sAuf1,
    defineScene({
      id: "s-auf-1-receive",
      title: "S auf 1 - Annahme",
      group: "S auf 1",
      phase: "receive",
      receivers: [5, 6, 1],
      players: [
        {
          role: "S", position: 1, start: SPOT.receiveRight,
          moves: [
            { to: SPOT.backRight, at: BEAT.serve, pace: "walk" },
            { to: SPOT.coverDeep, arrive: BEAT.attack, pace: "sprint", kind: "cover" },
            { to: SPOT.backRight, at: BEAT.attack + 200, pace: "run", kind: "return" },
          ],
        },
        {
          // Stacked in the middle with S and M, runs out to 4.
          role: "OH", position: 2, start: { x: 58, y: 20 },
          moves: [
            { to: SPOT.approachLeft, at: BEAT.serve, pace: "run" },
            ...OUTSIDE_ATTACK,
          ],
        },
        {
          role: "MB", position: 3, start: { x: 50, y: 30 },
          moves: [
            { to: MIDDLE_APPROACH, at: BEAT.serve + 800, pace: "jog" },
            ...MIDDLE_DECOY,
          ],
        },
        {
          // Stacked in the middle at the net, runs along the net to 2.
          role: "S", position: 4, start: { x: 42, y: 8 },
          moves: [
            { to: SPOT.setterTarget, at: BEAT.serve, pace: "sprint" },
            ...SETTER_COVER,
          ],
        },
        {
          role: "OH", position: 5, start: SPOT.receiveLeft,
          moves: [
            { to: SPOT.backLeft, at: BEAT.serve, pace: "walk" },
            { to: SPOT.coverLeftBack, arrive: BEAT.attack, pace: "sprint", kind: "cover" },
            { to: SPOT.backLeft, at: BEAT.attack + 200, pace: "run", kind: "return" },
          ],
        },
        {
          role: "L", position: 6, start: SPOT.receiveMiddle,
          moves: [
            { to: SPOT.backMiddle, at: BEAT.serve, pace: "walk" },
            { to: { x: 50, y: 55 }, at: BEAT.pass + 550, pace: "sprint" },
            { to: SPOT.coverLeftInside, arrive: BEAT.attack, pace: "run", kind: "cover" },
            { to: SPOT.backMiddle, at: BEAT.attack + 200, pace: "run", kind: "return" },
          ],
        },
      ],
      ball: [
        { action: "serve", at: BEAT.serve, point: SPOT.opponentServe },
        { action: "pass", at: BEAT.pass, by: 6 },
        { action: "set", at: BEAT.set, by: 4 },
        { action: "attack", at: BEAT.attack, by: 2 },
        { action: "land", at: BEAT.land, point: LANDING.attack },
      ],
    }),
    FOUR_TWO_SPECIALIZED_SERVE.aAuf1,
    defineScene({
      id: "a-auf-1-receive",
      title: "A auf 1 - Annahme",
      group: "A auf 1",
      phase: "receive",
      receivers: [5, 6, 1],
      players: [
        {
          role: "OH", position: 1, start: SPOT.receiveRight,
          moves: [
            { to: SPOT.backRight, at: BEAT.serve, pace: "walk" },
            { to: SPOT.backLeft, via: [{ x: 45, y: 88 }], at: BEAT.pass, pace: "sprint" },
            { to: SPOT.coverLeftBack, arrive: BEAT.attack + 150, pace: "sprint", kind: "cover" },
            { to: SPOT.backLeft, at: BEAT.attack + 350, pace: "run", kind: "return" },
          ],
        },
        {
          // Waits right next to the setter, then goes straight to the middle.
          role: "MB", position: 2, start: { x: 73, y: 21 },
          moves: [
            { to: MIDDLE_APPROACH, at: BEAT.serve, pace: "jog" },
            ...MIDDLE_DECOY,
          ],
        },
        {
          role: "S", position: 3, start: SPOT.setterTarget,
          moves: SETTER_COVER,
        },
        {
          role: "OH", position: 4, start: { x: 5, y: 33 },
          moves: [
            { to: SPOT.approachLeft, at: BEAT.serve, pace: "walk" },
            ...OUTSIDE_ATTACK,
          ],
        },
        {
          role: "L", position: 5, start: SPOT.receiveLeft,
          moves: [
            { to: SPOT.backLeft, at: BEAT.serve, pace: "walk" },
            { to: SPOT.backMiddle, at: BEAT.pass + 100, pace: "sprint" },
            { to: SPOT.coverLeftInside, at: BEAT.set, pace: "sprint", kind: "cover" },
            { to: SPOT.backMiddle, at: BEAT.attack + 200, pace: "run", kind: "return" },
          ],
        },
        {
          role: "S", position: 6, start: SPOT.receiveMiddle,
          moves: [
            { to: SPOT.backMiddle, at: BEAT.serve, pace: "walk" },
            { to: SPOT.backRight, via: [{ x: 65, y: 65 }], at: BEAT.pass, pace: "run" },
            { to: SPOT.coverDeep, at: BEAT.set, pace: "run", kind: "cover" },
            { to: SPOT.backRight, at: BEAT.attack + 200, pace: "run", kind: "return" },
          ],
        },
      ],
      ball: [
        { action: "serve", at: BEAT.serve, point: SPOT.opponentServe },
        { action: "pass", at: BEAT.pass, by: 5 },
        { action: "set", at: BEAT.set, by: 3 },
        { action: "attack", at: BEAT.attack, by: 4 },
        { action: "land", at: BEAT.land, point: LANDING.attack },
      ],
    }),
    FOUR_TWO_SPECIALIZED_SERVE.mAuf1,
    defineScene({
      id: "m-auf-1-receive",
      title: "M auf 1 - Annahme",
      group: "M auf 1",
      phase: "receive",
      receivers: [5, 6, 1],
      players: [
        {
          role: "L", position: 1, start: SPOT.receiveRight,
          moves: [
            { to: SPOT.backRight, at: BEAT.serve, pace: "walk" },
            { to: SPOT.backMiddle, at: BEAT.pass + 150, pace: "sprint" },
            { to: SPOT.coverLeftInside, at: BEAT.set, pace: "sprint", kind: "cover" },
            { to: SPOT.backMiddle, at: BEAT.attack + 200, pace: "run", kind: "return" },
          ],
        },
        {
          role: "S", position: 2, start: { x: 67, y: 10 },
          moves: [
            { to: SPOT.setterTarget, at: BEAT.serve, pace: "jog" },
            ...SETTER_COVER,
          ],
        },
        {
          // Deeper than M on the left sideline: A stays on 4, M runs in to 3.
          role: "OH", position: 3, start: { x: 9, y: 28 },
          moves: [
            { to: SPOT.approachLeft, at: BEAT.serve, pace: "run" },
            ...OUTSIDE_ATTACK,
          ],
        },
        {
          role: "MB", position: 4, start: { x: 5, y: 8 },
          moves: [
            { to: MIDDLE_APPROACH, at: BEAT.serve, pace: "run" },
            ...MIDDLE_DECOY,
          ],
        },
        {
          role: "S", position: 5, start: SPOT.receiveLeft,
          moves: [
            { to: SPOT.backLeft, at: BEAT.serve, pace: "walk" },
            { to: SPOT.backRight, via: [{ x: 42, y: 90 }], at: BEAT.pass, pace: "sprint" },
            { to: SPOT.coverDeep, arrive: BEAT.attack + 150, pace: "sprint", kind: "cover" },
            { to: SPOT.backRight, at: BEAT.attack + 200, pace: "run", kind: "return" },
          ],
        },
        {
          role: "OH", position: 6, start: SPOT.receiveMiddle,
          moves: [
            { to: SPOT.backMiddle, at: BEAT.serve, pace: "walk" },
            { to: SPOT.backLeft, at: BEAT.pass + 200, pace: "sprint" },
            { to: SPOT.coverLeftBack, at: BEAT.set, pace: "sprint", kind: "cover" },
            { to: SPOT.backLeft, at: BEAT.attack + 200, pace: "run", kind: "return" },
          ],
        },
      ],
      ball: [
        { action: "serve", at: BEAT.serve, point: SPOT.opponentServe },
        { action: "pass", at: BEAT.pass, by: 1 },
        { action: "set", at: BEAT.set, by: 2 },
        { action: "attack", at: BEAT.attack, by: 3 },
        { action: "land", at: BEAT.land, point: LANDING.attack },
      ],
    }),
    ...fourTwoSpecializedDefense,
  ],
});
