import type { GameSystem } from "../model/types";
import { defineScene } from "./defineScene";
import { withFullRotation } from "./fullRotation";
import { BEAT, LANDING, SERVE_FLIGHT_MS, SPOT } from "./spots";
import { fiveOneDefense } from "./5-1-defense";

export const fiveOneLibero: GameSystem = withFullRotation({
  id: "5-1-libero",
  name: "5-1",
  description: "Außen, Außen und Libero in der Annahme · Libero auf 6 · Zuspiel von 2",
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
        { role: "OPP", position: 4, start: SPOT.netRight },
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
          role: "S", position: 1, start: { x: 90, y: 85 },
          moves: [
            { to: SPOT.setterTarget, via: [{ x: 100, y: 50 }], at: 800, pace: "sprint" },
            { to: SPOT.coverRight, at: BEAT.set + 200, pace: "sprint", kind: "cover" },
            { to: SPOT.backRight, at: BEAT.attack + 200, pace: "run", kind: "return" },
          ],
        },
        {
          role: "OH", position: 2, start: SPOT.receiveRight,
          moves: [
            { to: SPOT.backRight, at: BEAT.serve, pace: "walk" },
            { to: SPOT.approachRight, at: BEAT.serve + 850, pace: "sprint" },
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
          role: "OH", position: 1, start: SPOT.serveLeft,
          moves: [
            { to: SPOT.backLeft, at: BEAT.serve + 700, pace: "sprint" },
          ],
        },
        { role: "MB", position: 2, start: SPOT.netMiddle },
        { role: "OPP", position: 3, start: SPOT.netRight },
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
            { to: SPOT.backLeft, at: BEAT.land, pace: "run", kind: "return" },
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
            { to: SPOT.approachRight, at: BEAT.serve + 700, pace: "run" },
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
          role: "L", position: 5, start: SPOT.receiveMiddle,
          moves: [
            { to: SPOT.backMiddle, at: BEAT.serve, pace: "walk" },
            { to: { x: 50, y: 60 }, at: BEAT.pass, pace: "jog" },
            { to: SPOT.coverLeftInside, arrive: BEAT.attack, pace: "sprint", kind: "cover" },
            { to: SPOT.backMiddle, at: BEAT.attack + 200, pace: "run", kind: "return" },
          ],
        },
        {
          role: "S", position: 6, start: SPOT.coverRightNet,
          moves: [
            { to: SPOT.setterTarget, at: 800, pace: "jog" },
            { to: SPOT.coverRight, at: BEAT.set + 200, pace: "sprint", kind: "cover" },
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
          role: "MB", position: 1, start: SPOT.serveMiddle,
          moves: [
            { to: SPOT.backMiddle, at: BEAT.serve + 700, pace: "sprint" },
          ],
        },
        { role: "OPP", position: 2, start: SPOT.netRight },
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
      id: "s-auf-5-receive",
      title: "S auf 5 - Annahme",
      group: "S auf 5",
      phase: "receive",
      players: [
        {
          role: "L", position: 1, start: SPOT.receiveRight,
          moves: [
            { to: SPOT.backRight, at: BEAT.serve, pace: "walk" },
            { to: { x: 50, y: 60 }, at: BEAT.pass, pace: "sprint" },
            { to: SPOT.coverLeftInside, arrive: BEAT.attack, pace: "sprint", kind: "cover" },
            { to: SPOT.backMiddle, at: BEAT.attack + 200, pace: "run", kind: "return" },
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
            { to: SPOT.backLeft, at: BEAT.attack + 200, pace: "run", kind: "return" },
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
        { role: "OH", position: 5, start: SPOT.backLeft },
        { role: "L", position: 6, start: SPOT.backMiddle },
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
            { to: { x: 95, y: 80 }, at: BEAT.serve + 700, pace: "jog" },
            { to: { x: 90, y: 40 }, at: BEAT.pass + 900, pace: "sprint" },
            { to: SPOT.receiveMiddle, at: BEAT.set + 850, pace: "sprint", kind: "cover" },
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
            { to: SPOT.backLeft, at: BEAT.attack + 200, pace: "run", kind: "return" },
          ],
        },
        {
          role: "L", position: 6, start: SPOT.receiveRight,
          moves: [
            { to: SPOT.backRight, at: BEAT.serve, pace: "walk" },
            { to: { x: 50, y: 55 }, at: BEAT.pass, pace: "sprint" },
            { to: SPOT.coverLeftInside, arrive: BEAT.attack, pace: "run", kind: "cover" },
            { to: SPOT.backMiddle, at: BEAT.attack + 200, pace: "run", kind: "return" },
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
          role: "OH", position: 1, start: SPOT.serveLeft,
          moves: [
            { to: SPOT.backLeft, at: BEAT.serve + 700, pace: "sprint" },
          ],
        },
        { role: "MB", position: 2, start: SPOT.netMiddle },
        { role: "S", position: 3, start: SPOT.netRight },
        { role: "OH", position: 4, start: SPOT.netLeft },
        { role: "L", position: 5, start: SPOT.backMiddle },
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
            { to: SPOT.backLeft, at: BEAT.land, pace: "run", kind: "return" },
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
          role: "L", position: 5, start: SPOT.receiveMiddle,
          moves: [
            { to: SPOT.backMiddle, at: BEAT.serve, pace: "walk" },
            { to: { x: 50, y: 55 }, at: BEAT.pass + 550, pace: "sprint" },
            { to: SPOT.coverLeftInside, arrive: BEAT.attack, pace: "run", kind: "cover" },
            { to: SPOT.backMiddle, at: BEAT.attack + 200, pace: "run", kind: "return" },
          ],
        },
        {
          role: "OPP", position: 6, start: { x: 65, y: 95 },
          moves: [
            { to: { x: 95, y: 80 }, at: BEAT.serve + 700, pace: "run" },
            { to: { x: 90, y: 40 }, at: BEAT.pass + 900, pace: "sprint" },
            { to: SPOT.receiveMiddle, at: BEAT.set + 850, pace: "sprint", kind: "cover" },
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
          role: "MB", position: 1, start: SPOT.serveMiddle,
          moves: [
            { to: SPOT.backMiddle, at: BEAT.serve + 700, pace: "sprint" },
          ],
        },
        { role: "S", position: 2, start: SPOT.netRight },
        { role: "OH", position: 3, start: SPOT.netLeft },
        { role: "MB", position: 4, start: SPOT.netMiddle },
        { role: "OPP", position: 5, start: SPOT.backRight },
        { role: "OH", position: 6, start: SPOT.backLeft },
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
          role: "L", position: 1, start: SPOT.receiveRight,
          moves: [
            { to: SPOT.backRight, at: BEAT.serve, pace: "walk" },
            { to: { x: 50, y: 55 }, at: BEAT.pass, pace: "sprint" },
            { to: SPOT.coverLeftInside, arrive: BEAT.attack, pace: "run", kind: "cover" },
            { to: SPOT.backMiddle, at: BEAT.attack + 200, pace: "run", kind: "return" },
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
            { to: { x: 95, y: 80 }, at: BEAT.serve + 700, pace: "sprint" },
            { to: { x: 90, y: 40 }, at: BEAT.pass + 900, pace: "sprint" },
            { to: SPOT.receiveMiddle, at: BEAT.set + 850, pace: "sprint", kind: "cover" },
            { to: SPOT.backRight, at: BEAT.land + 600, pace: "run", kind: "return" },
          ],
        },
        {
          role: "OH", position: 6, start: SPOT.receiveMiddle,
          moves: [
            { to: SPOT.backMiddle, at: BEAT.serve, pace: "walk" },
            { to: SPOT.backLeft, at: BEAT.pass + 550, pace: "sprint" },
            { to: SPOT.coverLeftBack, at: BEAT.set + 350, pace: "sprint", kind: "cover" },
            { to: SPOT.backLeft, at: BEAT.attack + 200, pace: "run", kind: "return" },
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
    ...fiveOneDefense,
  ],
});
