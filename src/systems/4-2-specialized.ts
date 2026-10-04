import type { GameSystem } from "../model/types";
import { defineScene } from "./defineScene";
import { withFullRotation } from "./fullRotation";
import { BEAT, LANDING, SERVE_FLIGHT_MS, SPOT } from "./spots";
import { fourTwoSpecializedDefense } from "./4-2-specialized-defense";

export const fourTwoSpecialized: GameSystem = withFullRotation({
  id: "4-2-specialized",
  name: "4-2 · Spezialisiert",
  description: "Libero tauscht mit der Mitte · Hinterfeld: Außen 5, Libero 6, Zuspieler 1 · Zuspiel von 2",
  scenes: [
    defineScene({
      id: "s-auf-1-serve",
      title: "S auf 1 - Aufschlag",
      group: "S auf 1",
      phase: "serve",
      players: [
        {
          role: "S", position: 1, start: SPOT.serveRight,
          moves: [
            { to: SPOT.backRight, at: BEAT.serve + 700, pace: "sprint" },
          ],
        },
        { role: "OH", position: 2, start: SPOT.netLeft },
        { role: "MB", position: 3, start: SPOT.netMiddle },
        { role: "S", position: 4, start: SPOT.netRight },
        { role: "OH", position: 5, start: SPOT.backLeft },
        { role: "L", position: 6, start: SPOT.backMiddle },
      ],
      ball: [
        { action: "serve", at: BEAT.serve, by: 1 },
        { action: "land", at: BEAT.serve + SERVE_FLIGHT_MS, point: LANDING.serve },
      ],
    }),
    defineScene({
      id: "s-auf-1-receive",
      title: "S auf 1 - Annahme",
      group: "S auf 1",
      phase: "receive",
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
          role: "OH", position: 2, start: { x: 95, y: 33 },
          moves: [
            { to: SPOT.approachRight, at: BEAT.serve, pace: "walk" },
            { to: { x: 90, y: 10 }, at: BEAT.set, pace: "sprint", kind: "approach" },
            { to: SPOT.coverRightNet, at: BEAT.set + 900, pace: "sprint", kind: "cover" },
            { to: SPOT.netLeft, at: BEAT.land + 100, pace: "run", kind: "return" },
          ],
        },
        {
          role: "MB", position: 3, start: { x: 8, y: 33 },
          moves: [
            { to: SPOT.approachLeft, at: BEAT.serve, pace: "walk" },
            { to: SPOT.attackLeft, arrive: BEAT.attack, pace: "run", kind: "approach" },
            { to: SPOT.netMiddle, at: BEAT.attack + 200, pace: "run", kind: "return" },
          ],
        },
        {
          role: "S", position: 4, start: { x: 5, y: 10 },
          moves: [
            { to: SPOT.setterTarget, at: BEAT.serve, pace: "sprint" },
            { to: SPOT.coverLeftNet, arrive: BEAT.attack, pace: "sprint", kind: "cover" },
            { to: SPOT.netRight, at: BEAT.attack + 200, pace: "run", kind: "return" },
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
        { action: "attack", at: BEAT.attack, by: 3 },
        { action: "land", at: BEAT.land, point: LANDING.attack },
      ],
    }),
    defineScene({
      id: "a-auf-1-serve",
      title: "A auf 1 - Aufschlag",
      group: "A auf 1",
      phase: "serve",
      players: [
        {
          role: "OH", position: 1, start: SPOT.serveLeft,
          moves: [
            { to: SPOT.backLeft, at: BEAT.serve + 700, pace: "sprint" },
          ],
        },
        { role: "MB", position: 2, start: SPOT.netMiddle },
        { role: "S", position: 3, start: SPOT.netRight },
        { role: "OH", position: 4, start: SPOT.netLeft },
        { role: "L", position: 5, start: SPOT.backMiddle },
        { role: "S", position: 6, start: SPOT.backRight },
      ],
      ball: [
        { action: "serve", at: BEAT.serve, by: 1 },
        { action: "land", at: BEAT.serve + SERVE_FLIGHT_MS, point: LANDING.serve },
      ],
    }),
    defineScene({
      id: "a-auf-1-receive",
      title: "A auf 1 - Annahme",
      group: "A auf 1",
      phase: "receive",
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
          role: "MB", position: 2, start: { x: 95, y: 33 },
          moves: [
            { to: SPOT.approachRight, at: BEAT.serve, pace: "walk" },
            { to: { x: 90, y: 10 }, at: BEAT.set, pace: "sprint", kind: "approach" },
            { to: SPOT.coverRightNet, at: BEAT.set + 900, pace: "sprint", kind: "cover" },
            { to: SPOT.netMiddle, at: BEAT.land + 100, pace: "run", kind: "return" },
          ],
        },
        {
          role: "S", position: 3, start: SPOT.setterTarget,
          moves: [
            { to: SPOT.coverLeftNet, arrive: BEAT.attack, pace: "sprint", kind: "cover" },
            { to: SPOT.netRight, at: BEAT.attack + 200, pace: "run", kind: "return" },
          ],
        },
        {
          role: "OH", position: 4, start: { x: 5, y: 33 },
          moves: [
            { to: SPOT.approachLeft, at: BEAT.serve, pace: "walk" },
            { to: SPOT.attackLeft, arrive: BEAT.attack, pace: "run", kind: "approach" },
            { to: SPOT.netLeft, at: BEAT.attack + 200, pace: "run", kind: "return" },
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
    defineScene({
      id: "m-auf-1-serve",
      title: "M auf 1 - Aufschlag",
      group: "M auf 1",
      phase: "serve",
      players: [
        {
          role: "MB", position: 1, start: SPOT.serveMiddle,
          moves: [
            { to: SPOT.backMiddle, at: BEAT.serve + 700, pace: "sprint" },
          ],
        },
        { role: "S", position: 2, start: SPOT.netRight },
        { role: "OH", position: 3, start: SPOT.netLeft },
        { role: "MB", position: 4, start: SPOT.netMiddle },
        { role: "S", position: 5, start: SPOT.backRight },
        { role: "OH", position: 6, start: SPOT.backLeft },
      ],
      ball: [
        { action: "serve", at: BEAT.serve, by: 1 },
        { action: "land", at: BEAT.serve + SERVE_FLIGHT_MS, point: LANDING.serve },
      ],
    }),
    defineScene({
      id: "m-auf-1-receive",
      title: "M auf 1 - Annahme",
      group: "M auf 1",
      phase: "receive",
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
          role: "S", position: 2, start: { x: 95, y: 10 },
          moves: [
            { to: SPOT.setterTarget, at: BEAT.serve, pace: "jog" },
            { to: SPOT.coverLeftNet, arrive: BEAT.attack, pace: "sprint", kind: "cover" },
            { to: SPOT.netRight, at: BEAT.attack + 200, pace: "run", kind: "return" },
          ],
        },
        {
          role: "OH", position: 3, start: { x: 90, y: 33 },
          moves: [
            { to: SPOT.approachRight, at: BEAT.serve, pace: "walk" },
            { to: { x: 90, y: 10 }, at: BEAT.set, pace: "sprint", kind: "approach" },
            { to: SPOT.coverRightNet, at: BEAT.set + 900, pace: "sprint", kind: "cover" },
            { to: SPOT.netLeft, at: BEAT.land + 100, pace: "run", kind: "return" },
          ],
        },
        {
          role: "MB", position: 4, start: { x: 5, y: 33 },
          moves: [
            { to: SPOT.approachLeft, at: BEAT.serve, pace: "walk" },
            { to: SPOT.attackLeft, arrive: BEAT.attack, pace: "run", kind: "approach" },
            { to: SPOT.netMiddle, at: BEAT.attack + 200, pace: "run", kind: "return" },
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
        { action: "attack", at: BEAT.attack, by: 4 },
        { action: "land", at: BEAT.land, point: LANDING.attack },
      ],
    }),
    ...fourTwoSpecializedDefense,
  ],
});
