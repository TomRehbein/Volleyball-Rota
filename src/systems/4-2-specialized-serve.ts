import { defineScene } from "./defineScene";
import { BEAT, LANDING, SERVE_FLIGHT_MS, SPOT } from "./spots";

/** Serve scenes shared by both specialized 4-2 systems: the serving formation does not depend on the receive variant. */
export const FOUR_TWO_SPECIALIZED_SERVE = {
  sAuf1: defineScene({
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
  aAuf1: defineScene({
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
  mAuf1: defineScene({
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
} as const;
