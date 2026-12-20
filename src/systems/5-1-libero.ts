import type { Scene } from "../model/types";
import { defineScene } from "./defineScene";
import { withVariants } from "./variants";
import { BEAT, LANDING, SERVE_FLIGHT_MS, SPOT } from "./spots";
import { fiveOneDefense } from "./5-1-defense";

export function fiveOneScenes(libero: "5" | "6" | "ohne"): Scene[] {
  const middleRole = libero === "ohne" ? "MB" : "L";
  const middleBase = libero === "5" ? SPOT.backLeft : SPOT.backMiddle;
  const outsideBase = libero === "5" ? SPOT.backMiddle : SPOT.backLeft;
  const middleServe = libero === "5" ? SPOT.serveLeft : SPOT.serveMiddle;
  const outsideServe = libero === "5" ? SPOT.serveMiddle : SPOT.serveLeft;

  const outside = { role: "OH", position: 5 } as const;
  const middle = { role: middleRole, position: 6 } as const;
  const defense = libero === "5" ? fiveOneDefense(middle, outside) : fiveOneDefense(outside, middle);

  // Let the outside hitter cross behind before the libero moves left.
  const middleReturn = BEAT.attack + (libero === "5" ? 600 : 0);

  return [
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
        { role: "OPP", position: 4, start: SPOT.netRight },
        { role: "OH", position: 5, start: outsideBase },
        { role: middleRole, position: 6, start: middleBase },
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
          role: "S", position: 1, start: { x: 75, y: 88 },
          moves: [
            { to: SPOT.setterTarget, via: [{ x: 93, y: 74 }], at: 800, pace: "sprint" },
            { to: SPOT.coverRight, at: BEAT.set + 200, pace: "sprint", kind: "cover" },
            { to: SPOT.backRight, at: BEAT.attack + 200, pace: "run", kind: "return" },
          ],
        },
        {
          role: "OH", position: 2, start: SPOT.receiveRight,
          moves: [
            { to: SPOT.backRight, at: BEAT.serve, pace: "walk" },
            { to: SPOT.approachRight, at: BEAT.pass, pace: "sprint" },
            { to: { x: 90, y: 10 }, at: BEAT.set, pace: "sprint", kind: "approach" },
            { to: SPOT.coverRightNet, at: BEAT.set + 900, pace: "sprint", kind: "cover" },
            { to: SPOT.netLeft, at: BEAT.land + 100, pace: "run", kind: "return" },
          ],
        },
        {
          role: "MB", position: 3, start: { x: 50, y: 20 },
          moves: [
            { to: SPOT.approachMiddle, at: BEAT.serve, pace: "jog" },
            { to: SPOT.quickMiddle, arrive: BEAT.set + 350, pace: "sprint", kind: "approach" },
            { to: SPOT.coverLeftNet, arrive: BEAT.attack + 100, pace: "jog", kind: "cover" },
            { to: SPOT.netMiddle, at: BEAT.attack + 200, pace: "run", kind: "return" },
          ],
        },
        {
          role: "OPP", position: 4, start: { x: 5, y: 33 },
          moves: [
            { to: SPOT.approachLeft, at: BEAT.serve, pace: "walk" },
            { to: SPOT.attackLeft, arrive: BEAT.attack, pace: "run", kind: "approach" },
            { to: SPOT.netRight, via: [{ x: 50, y: 28 }], at: BEAT.attack + 200, pace: "run", kind: "return" },
          ],
        },
        {
          role: "OH", position: 5, start: SPOT.receiveLeft,
          moves: [
            { to: SPOT.backLeft, at: BEAT.serve, pace: "walk" },
            { to: SPOT.coverLeftBack, arrive: BEAT.attack, pace: "sprint", kind: "cover" },
            { to: outsideBase, at: BEAT.attack + 200, pace: "run", kind: "return" },
          ],
        },
        {
          role: middleRole, position: 6, start: SPOT.receiveMiddle,
          moves: [
            { to: SPOT.backMiddle, at: BEAT.serve, pace: "walk" },
            { to: { x: 50, y: 55 }, at: BEAT.pass + 550, pace: "sprint" },
            { to: SPOT.coverLeftInside, arrive: BEAT.attack, pace: "run", kind: "cover" },
            { to: middleBase, at: middleReturn + 200, pace: "run", kind: "return" },
          ],
        },
      ],
      ball: [
        { action: "serve", at: BEAT.serve, point: SPOT.opponentServe },
        { action: "pass", at: BEAT.pass, by: 6 },
        { action: "set", at: BEAT.set, by: 1 },
        { action: "attack", at: BEAT.attack, by: 4 },
        { action: "land", at: BEAT.land, point: LANDING.attack },
      ],
    }),
    defineScene({
      id: "s-auf-6-serve",
      title: "S auf 6 - Aufschlag",
      group: "S auf 6",
      phase: "serve",
      players: [
        {
          role: "OH", position: 1, start: outsideServe,
          moves: [
            { to: outsideBase, at: BEAT.serve + 700, pace: "sprint" },
          ],
        },
        { role: "MB", position: 2, start: SPOT.netMiddle },
        { role: "OPP", position: 3, start: SPOT.netRight },
        { role: "OH", position: 4, start: SPOT.netLeft },
        { role: middleRole, position: 5, start: middleBase },
        { role: "S", position: 6, start: SPOT.backRight },
      ],
      ball: [
        { action: "serve", at: BEAT.serve, by: 1 },
        { action: "land", at: BEAT.serve + SERVE_FLIGHT_MS, point: LANDING.serve },
      ],
    }),
    defineScene({
      id: "s-auf-6-receive",
      title: "S auf 6 - Annahme",
      group: "S auf 6",
      phase: "receive",
      players: [
        {
          role: "OH", position: 1, start: SPOT.receiveRight,
          moves: [
            { to: SPOT.backRight, at: BEAT.serve, pace: "walk" },
            { to: SPOT.backLeft, via: [{ x: 50, y: 100 }], at: BEAT.pass, pace: "sprint" },
            { to: SPOT.coverLeftBack, at: BEAT.set + 600, pace: "sprint", kind: "cover" },
            { to: outsideBase, at: BEAT.land, pace: "run", kind: "return" },
          ],
        },
        {
          role: "MB", position: 2, start: { x: 95, y: 33 },
          moves: [
            { to: SPOT.approachMiddle, at: BEAT.serve + 700, pace: "sprint" },
            { to: SPOT.quickMiddle, at: BEAT.set, pace: "sprint", kind: "approach" },
            { to: SPOT.coverLeftNet, at: BEAT.set + 850, pace: "sprint", kind: "cover" },
            { to: SPOT.netMiddle, at: BEAT.attack + 300, pace: "run", kind: "return" },
          ],
        },
        {
          role: "OPP", position: 3, start: SPOT.netRight,
          moves: [
            { to: { x: 88, y: 28 }, at: BEAT.serve + 700, pace: "run" },
            { to: { x: 90, y: 10 }, at: BEAT.set, pace: "sprint", kind: "approach" },
            { to: SPOT.coverRightNet, at: BEAT.set + 900, pace: "sprint", kind: "cover" },
            { to: SPOT.netRight, at: BEAT.land + 100, pace: "run", kind: "return" },
          ],
        },
        {
          role: "OH", position: 4, start: SPOT.receiveLeft,
          moves: [
            { to: SPOT.backLeft, at: BEAT.serve, pace: "walk" },
            { to: SPOT.approachLeft, at: BEAT.serve + 700, pace: "run" },
            { to: SPOT.attackLeft, arrive: BEAT.attack, pace: "run", kind: "approach" },
            { to: SPOT.netLeft, at: BEAT.attack + 200, pace: "run", kind: "return" },
          ],
        },
        {
          role: middleRole, position: 5, start: SPOT.receiveMiddle,
          moves: [
            { to: SPOT.backMiddle, at: BEAT.serve, pace: "walk" },
            { to: { x: 50, y: 60 }, at: BEAT.pass, pace: "jog" },
            { to: SPOT.coverLeftInside, arrive: BEAT.attack, pace: "sprint", kind: "cover" },
            { to: middleBase, at: middleReturn + 200, pace: "run", kind: "return" },
          ],
        },
        {
          role: "S", position: 6, start: SPOT.coverRightNet,
          moves: [
            { to: SPOT.setterTarget, at: 800, pace: "jog" },
            { to: { x: 55, y: 25 }, at: BEAT.set + 200, pace: "jog", kind: "cover" },
            { to: SPOT.backRight, at: BEAT.attack + 200, pace: "run", kind: "return" },
          ],
        },
      ],
      ball: [
        { action: "serve", at: BEAT.serve, point: SPOT.opponentServe },
        { action: "pass", at: BEAT.pass, by: 5 },
        { action: "set", at: BEAT.set, by: 6 },
        { action: "attack", at: BEAT.attack, by: 4 },
        { action: "land", at: BEAT.land, point: LANDING.attack },
      ],
    }),
    defineScene({
      id: "s-auf-5-serve",
      title: "S auf 5 - Aufschlag",
      group: "S auf 5",
      phase: "serve",
      players: [
        {
          role: "MB", position: 1, start: middleServe,
          moves: [
            { to: middleBase, at: BEAT.serve + 700, pace: "sprint" },
          ],
        },
        { role: "OPP", position: 2, start: SPOT.netRight },
        { role: "OH", position: 3, start: SPOT.netLeft },
        { role: "MB", position: 4, start: SPOT.netMiddle },
        { role: "S", position: 5, start: SPOT.backRight },
        { role: "OH", position: 6, start: outsideBase },
      ],
      ball: [
        { action: "serve", at: BEAT.serve, by: 1 },
        { action: "land", at: BEAT.serve + SERVE_FLIGHT_MS, point: LANDING.serve },
      ],
    }),
    defineScene({
      id: "s-auf-5-receive",
      title: "S auf 5 - Annahme",
      group: "S auf 5",
      phase: "receive",
      players: [
        {
          role: middleRole, position: 1, start: SPOT.receiveRight,
          moves: [
            { to: SPOT.backRight, at: BEAT.serve, pace: "walk" },
            { to: { x: 50, y: 60 }, at: BEAT.pass, pace: "sprint" },
            { to: SPOT.coverLeftInside, arrive: BEAT.attack, pace: "sprint", kind: "cover" },
            { to: middleBase, at: middleReturn + 200, pace: "run", kind: "return" },
          ],
        },
        {
          role: "OPP", position: 2, start: { x: 95, y: 33 },
          moves: [
            { to: SPOT.approachRight, at: BEAT.serve + 700, pace: "walk" },
            { to: { x: 90, y: 10 }, at: BEAT.set, pace: "sprint", kind: "approach" },
            { to: SPOT.coverRightNet, at: BEAT.set + 900, pace: "sprint", kind: "cover" },
            { to: SPOT.netRight, at: BEAT.land + 100, pace: "run", kind: "return" },
          ],
        },
        {
          role: "OH", position: 3, start: SPOT.receiveLeft,
          moves: [
            { to: SPOT.backLeft, at: BEAT.serve, pace: "walk" },
            { to: SPOT.approachLeft, at: BEAT.serve + 700, pace: "run" },
            { to: SPOT.attackLeft, arrive: BEAT.attack, pace: "run", kind: "approach" },
            { to: SPOT.netLeft, at: BEAT.attack + 200, pace: "run", kind: "return" },
          ],
        },
        {
          role: "MB", position: 4, start: { x: 5, y: 15 },
          moves: [
            { to: SPOT.approachMiddle, at: BEAT.serve + 700, pace: "sprint" },
            { to: SPOT.quickMiddle, at: BEAT.set, pace: "sprint", kind: "approach" },
            { to: SPOT.coverLeftNet, at: BEAT.set + 850, pace: "sprint", kind: "cover" },
            { to: SPOT.netMiddle, at: BEAT.attack + 300, pace: "run", kind: "return" },
          ],
        },
        {
          role: "S", position: 5, start: { x: 40, y: 25 },
          moves: [
            { to: SPOT.setterTarget, at: 800, pace: "run" },
            { to: SPOT.coverRight, at: BEAT.set + 200, pace: "sprint", kind: "cover" },
            { to: SPOT.backRight, at: BEAT.attack + 200, pace: "run", kind: "return" },
          ],
        },
        {
          role: "OH", position: 6, start: SPOT.receiveMiddle,
          moves: [
            { to: SPOT.backMiddle, at: BEAT.serve, pace: "walk" },
            { to: SPOT.backLeft, at: BEAT.pass + 350, pace: "sprint" },
            { to: SPOT.coverLeftBack, arrive: BEAT.attack, pace: "sprint", kind: "cover" },
            { to: outsideBase, at: BEAT.attack + 200, pace: "run", kind: "return" },
          ],
        },
      ],
      ball: [
        { action: "serve", at: BEAT.serve, point: SPOT.opponentServe },
        { action: "pass", at: BEAT.pass, by: 6 },
        { action: "set", at: BEAT.set, by: 5 },
        { action: "attack", at: BEAT.attack, by: 3 },
        { action: "land", at: BEAT.land, point: LANDING.attack },
      ],
    }),
    defineScene({
      id: "s-auf-4-serve",
      title: "S auf 4 - Aufschlag",
      group: "S auf 4",
      phase: "serve",
      players: [
        {
          role: "OPP", position: 1, start: SPOT.serveRight,
          moves: [
            { to: SPOT.backRight, at: BEAT.serve + 700, pace: "sprint" },
          ],
        },
        { role: "OH", position: 2, start: SPOT.netLeft },
        { role: "MB", position: 3, start: SPOT.netMiddle },
        { role: "S", position: 4, start: SPOT.netRight },
        { role: "OH", position: 5, start: outsideBase },
        { role: middleRole, position: 6, start: middleBase },
      ],
      ball: [
        { action: "serve", at: BEAT.serve, by: 1 },
        { action: "land", at: BEAT.serve + SERVE_FLIGHT_MS, point: LANDING.serve },
      ],
    }),
    defineScene({
      id: "s-auf-4-receive",
      title: "S auf 4 - Annahme",
      group: "S auf 4",
      phase: "receive",
      players: [
        {
          role: "OPP", position: 1, start: { x: 95, y: 95 },
          moves: [
            { to: { x: 90, y: 58 }, at: BEAT.serve + 700, pace: "run" },
            { to: SPOT.receiveMiddle, at: BEAT.set, pace: "sprint", kind: "cover" },
            { to: SPOT.backRight, at: BEAT.land + 600, pace: "run", kind: "return" },
          ],
        },
        {
          role: "OH", position: 2, start: SPOT.receiveLeft,
          moves: [
            { to: SPOT.backLeft, at: BEAT.serve, pace: "walk" },
            { to: SPOT.approachLeft, at: BEAT.serve + 700, pace: "run" },
            { to: SPOT.attackLeft, arrive: BEAT.attack, pace: "run", kind: "approach" },
            { to: SPOT.netLeft, at: BEAT.attack + 200, pace: "run", kind: "return" },
          ],
        },
        {
          role: "MB", position: 3, start: { x: 8, y: 33 },
          moves: [
            { to: SPOT.approachMiddle, at: BEAT.serve + 700, pace: "sprint" },
            { to: SPOT.quickMiddle, at: BEAT.set, pace: "sprint", kind: "approach" },
            { to: SPOT.coverLeftNet, at: BEAT.set + 850, pace: "sprint", kind: "cover" },
            { to: SPOT.netMiddle, at: BEAT.attack + 300, pace: "run", kind: "return" },
          ],
        },
        {
          role: "S", position: 4, start: { x: 5, y: 10 },
          moves: [
            { to: SPOT.setterTarget, at: BEAT.serve, pace: "sprint" },
            { to: SPOT.coverRightNet, arrive: BEAT.attack, pace: "jog", kind: "cover" },
            { to: SPOT.netRight, at: BEAT.attack + 200, pace: "run", kind: "return" },
          ],
        },
        {
          role: "OH", position: 5, start: SPOT.receiveMiddle,
          moves: [
            { to: SPOT.backMiddle, at: BEAT.serve, pace: "walk" },
            { to: SPOT.backLeft, at: BEAT.pass + 350, pace: "sprint" },
            { to: SPOT.coverLeftBack, arrive: BEAT.attack, pace: "sprint", kind: "cover" },
            { to: outsideBase, at: BEAT.attack + 200, pace: "run", kind: "return" },
          ],
        },
        {
          role: middleRole, position: 6, start: SPOT.receiveRight,
          moves: [
            { to: SPOT.backRight, at: BEAT.serve, pace: "walk" },
            { to: { x: 50, y: 55 }, at: BEAT.pass, pace: "sprint" },
            { to: { x: 42, y: 45 }, arrive: BEAT.attack, pace: "run", kind: "cover" },
            { to: middleBase, at: middleReturn + 400, pace: "run", kind: "return" },
          ],
        },
      ],
      ball: [
        { action: "serve", at: BEAT.serve, point: SPOT.opponentServe },
        { action: "pass", at: BEAT.pass, by: 5 },
        { action: "set", at: BEAT.set, by: 4 },
        { action: "attack", at: BEAT.attack, by: 2 },
        { action: "land", at: BEAT.land, point: LANDING.attack },
      ],
    }),
    defineScene({
      id: "s-auf-3-serve",
      title: "S auf 3 - Aufschlag",
      group: "S auf 3",
      phase: "serve",
      players: [
        {
          role: "OH", position: 1, start: outsideServe,
          moves: [
            { to: outsideBase, at: BEAT.serve + 700, pace: "sprint" },
          ],
        },
        { role: "MB", position: 2, start: SPOT.netMiddle },
        { role: "S", position: 3, start: SPOT.netRight },
        { role: "OH", position: 4, start: SPOT.netLeft },
        { role: middleRole, position: 5, start: middleBase },
        { role: "OPP", position: 6, start: SPOT.backRight },
      ],
      ball: [
        { action: "serve", at: BEAT.serve, by: 1 },
        { action: "land", at: BEAT.serve + SERVE_FLIGHT_MS, point: LANDING.serve },
      ],
    }),
    defineScene({
      id: "s-auf-3-receive",
      title: "S auf 3 - Annahme",
      group: "S auf 3",
      phase: "receive",
      players: [
        {
          role: "OH", position: 1, start: SPOT.receiveRight,
          moves: [
            { to: SPOT.backRight, at: BEAT.serve, pace: "walk" },
            { to: SPOT.backLeft, via: [{ x: 50, y: 100 }], at: BEAT.pass, pace: "sprint" },
            { to: SPOT.coverLeftBack, at: BEAT.set + 600, pace: "sprint", kind: "cover" },
            { to: outsideBase, at: BEAT.land, pace: "run", kind: "return" },
          ],
        },
        {
          role: "MB", position: 2, start: { x: 80, y: 25 },
          moves: [
            { to: SPOT.approachMiddle, at: BEAT.serve + 700, pace: "run" },
            { to: SPOT.quickMiddle, at: BEAT.set, pace: "sprint", kind: "approach" },
            { to: SPOT.coverLeftNet, at: BEAT.set + 850, pace: "sprint", kind: "cover" },
            { to: SPOT.netMiddle, at: BEAT.attack + 300, pace: "run", kind: "return" },
          ],
        },
        {
          role: "S", position: 3, start: SPOT.setterTarget,
          moves: [
            { to: SPOT.coverRightNet, arrive: BEAT.attack, pace: "jog", kind: "cover" },
            { to: SPOT.netRight, at: BEAT.attack + 200, pace: "run", kind: "return" },
          ],
        },
        {
          role: "OH", position: 4, start: SPOT.receiveLeft,
          moves: [
            { to: SPOT.backLeft, at: BEAT.serve, pace: "walk" },
            { to: SPOT.approachLeft, at: BEAT.serve + 700, pace: "run" },
            { to: SPOT.attackLeft, arrive: BEAT.attack, pace: "run", kind: "approach" },
            { to: SPOT.netLeft, at: BEAT.attack + 200, pace: "run", kind: "return" },
          ],
        },
        {
          role: middleRole, position: 5, start: SPOT.receiveMiddle,
          moves: [
            { to: SPOT.backMiddle, at: BEAT.serve, pace: "walk" },
            { to: { x: 50, y: 55 }, at: BEAT.pass + 550, pace: "sprint" },
            { to: SPOT.coverLeftInside, arrive: BEAT.attack, pace: "run", kind: "cover" },
            { to: middleBase, at: middleReturn + 200, pace: "run", kind: "return" },
          ],
        },
        {
          role: "OPP", position: 6, start: { x: 65, y: 95 },
          moves: [
            { to: { x: 90, y: 58 }, via: [{ x: 92, y: 80 }], at: BEAT.serve + 700, pace: "sprint" },
            { to: SPOT.receiveMiddle, at: BEAT.set, pace: "sprint", kind: "cover" },
            { to: SPOT.backRight, at: BEAT.land + 600, pace: "run", kind: "return" },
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
      id: "s-auf-2-serve",
      title: "S auf 2 - Aufschlag",
      group: "S auf 2",
      phase: "serve",
      players: [
        {
          role: "MB", position: 1, start: middleServe,
          moves: [
            { to: middleBase, at: BEAT.serve + 700, pace: "sprint" },
          ],
        },
        { role: "S", position: 2, start: SPOT.netRight },
        { role: "OH", position: 3, start: SPOT.netLeft },
        { role: "MB", position: 4, start: SPOT.netMiddle },
        { role: "OPP", position: 5, start: SPOT.backRight },
        { role: "OH", position: 6, start: outsideBase },
      ],
      ball: [
        { action: "serve", at: BEAT.serve, by: 1 },
        { action: "land", at: BEAT.serve + SERVE_FLIGHT_MS, point: LANDING.serve },
      ],
    }),
    defineScene({
      id: "s-auf-2-receive",
      title: "S auf 2 - Annahme",
      group: "S auf 2",
      phase: "receive",
      players: [
        {
          role: middleRole, position: 1, start: SPOT.receiveRight,
          moves: [
            { to: SPOT.backRight, at: BEAT.serve, pace: "walk" },
            { to: { x: 50, y: 55 }, at: BEAT.pass, pace: "sprint" },
            { to: { x: 42, y: 45 }, arrive: BEAT.attack, pace: "run", kind: "cover" },
            { to: middleBase, at: middleReturn + 400, pace: "run", kind: "return" },
          ],
        },
        {
          role: "S", position: 2, start: SPOT.setterTarget,
          moves: [
            { to: SPOT.coverRightNet, arrive: BEAT.attack, pace: "jog", kind: "cover" },
            { to: SPOT.netRight, at: BEAT.attack + 200, pace: "run", kind: "return" },
          ],
        },
        {
          role: "OH", position: 3, start: SPOT.receiveLeft,
          moves: [
            { to: SPOT.backLeft, at: BEAT.serve, pace: "walk" },
            { to: SPOT.approachLeft, at: BEAT.serve + 700, pace: "run" },
            { to: SPOT.attackLeft, arrive: BEAT.attack, pace: "run", kind: "approach" },
            { to: SPOT.netLeft, at: BEAT.attack + 200, pace: "run", kind: "return" },
          ],
        },
        {
          role: "MB", position: 4, start: { x: 5, y: 33 },
          moves: [
            { to: SPOT.approachMiddle, at: BEAT.serve + 700, pace: "sprint" },
            { to: SPOT.quickMiddle, at: BEAT.set, pace: "sprint", kind: "approach" },
            { to: SPOT.coverLeftNet, at: BEAT.set + 850, pace: "sprint", kind: "cover" },
            { to: SPOT.netMiddle, at: BEAT.attack + 300, pace: "run", kind: "return" },
          ],
        },
        {
          role: "OPP", position: 5, start: { x: 35, y: 95 },
          moves: [
            { to: { x: 90, y: 58 }, via: [{ x: 85, y: 85 }], at: BEAT.serve + 700, pace: "sprint" },
            { to: SPOT.receiveMiddle, at: BEAT.set, pace: "sprint", kind: "cover" },
            { to: SPOT.backRight, at: BEAT.land + 600, pace: "run", kind: "return" },
          ],
        },
        {
          role: "OH", position: 6, start: SPOT.receiveMiddle,
          moves: [
            { to: SPOT.backMiddle, at: BEAT.serve, pace: "walk" },
            { to: SPOT.backLeft, at: BEAT.pass + 550, pace: "sprint" },
            { to: SPOT.coverLeftBack, at: BEAT.set + 350, pace: "sprint", kind: "cover" },
            { to: outsideBase, at: BEAT.attack + 200, pace: "run", kind: "return" },
          ],
        },
      ],
      ball: [
        { action: "serve", at: BEAT.serve, point: SPOT.opponentServe },
        { action: "pass", at: BEAT.pass, by: 6 },
        { action: "set", at: BEAT.set, by: 2 },
        { action: "attack", at: BEAT.attack, by: 3 },
        { action: "land", at: BEAT.land, point: LANDING.attack },
      ],
    }),
    ...defense,
  ];
}

export const fiveOneLibero = withVariants({
  id: "5-1-libero",
  name: "5-1",
  description: "Dreierannahme mit beiden Außen · Zuspiel von 2",
  variants: {
    libero: [
      { id: "5", label: "L auf 5", hint: "Libero hinten links, Außen hinten in der Mitte" },
      { id: "6", label: "L auf 6", hint: "Libero hinten in der Mitte, Außen hinten links" },
      { id: "ohne", label: "ohne L", hint: "Mittelblocker bleibt im Feld und verteidigt auf 6" },
    ],
  },
  build: ({ libero }) => fiveOneScenes(libero === "6" || libero === "ohne" ? libero : "5"),
});
