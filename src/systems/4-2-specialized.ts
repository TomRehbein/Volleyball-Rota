import type { GameSystem } from "../model/types";

export const fourTwoSpecialized: GameSystem = {
  id: "4-2-specialized",
  name: "4-2 spezialisiert",
  description: "Hinterfeld: Außen auf 5, Libero auf 6, Mitte auf 1 – Zuspiel von Position 2",
  scenes: [
    {
      id: "s-auf-1-serve",
      title: "S auf 1 - Aufschlag",
      group: "S auf 1",
      phase: "serve",
      players: [
        {
          role: "S", position: 1, start: { x: 50, y: 110 },
          moves: [
            { to: { x: 50, y: 75 }, at: 1500, duration: 500 },
          ],
        },
        {
          role: "OH", position: 2, start: { x: 20, y: 5 },
          moves: [
            { to: { x: 20, y: 5 }, at: 1000, duration: 1000 },
          ],
        },
        {
          role: "MB", position: 3, start: { x: 50, y: 5 },
          moves: [
            { to: { x: 50, y: 5 }, at: 1000, duration: 1000 },
          ],
        },
        {
          role: "S", position: 4, start: { x: 80, y: 5 },
          moves: [
            { to: { x: 80, y: 5 }, at: 1000, duration: 1000 },
          ],
        },
        { role: "OH", position: 5, start: { x: 20, y: 70 }, moves: [] },
        { role: "MB", position: 6, start: { x: 80, y: 70 }, moves: [] },
      ],
      ball: {
        start: { x: 50, y: 105 },
        moves: [
          { to: { x: 50, y: -50 }, at: 1000, duration: 1000 },
        ],
      },
    },
    {
      id: "s-auf-1-receive",
      title: "S auf 1 - Annahme",
      group: "S auf 1",
      phase: "receive",
      players: [
        {
          role: "L", position: 1, start: { x: 80, y: 75 },
          moves: [
            { to: { x: 80, y: 70 }, at: 1000, duration: 500 },
            { to: { x: 50, y: 55 }, at: 2000, duration: 800 },
            { to: { x: 35, y: 35 }, at: 3200, duration: 800 },
            { to: { x: 50, y: 75 }, at: 4200, duration: 800 },
          ],
        },
        {
          role: "OH", position: 2, start: { x: 95, y: 33 },
          moves: [
            { to: { x: 95, y: 40 }, at: 1000, duration: 1000 },
            { to: { x: 90, y: 5 }, at: 3000, duration: 1000 },
            { to: { x: 75, y: 20 }, at: 3500, duration: 600 },
            { to: { x: 20, y: 5 }, at: 4200, duration: 800 },
          ],
        },
        {
          role: "MB", position: 3, start: { x: 8, y: 33 },
          moves: [
            { to: { x: 5, y: 40 }, at: 1000, duration: 1000 },
            { to: { x: 10, y: 10 }, at: 3000, duration: 1000 },
            { to: { x: 50, y: 5 }, at: 4200, duration: 800 },
          ],
        },
        {
          role: "S", position: 4, start: { x: 5, y: 10 },
          moves: [
            { to: { x: 65, y: 15 }, at: 1000, duration: 1000 },
            { to: { x: 40, y: 10 }, at: 3200, duration: 800 },
            { to: { x: 80, y: 5 }, at: 4200, duration: 800 },
          ],
        },
        {
          role: "OH", position: 5, start: { x: 20, y: 75 },
          moves: [
            { to: { x: 20, y: 70 }, at: 1000, duration: 500 },
            { to: { x: 10, y: 40 }, at: 3200, duration: 800 },
            { to: { x: 20, y: 70 }, at: 4200, duration: 800 },
          ],
        },
        {
          role: "MB", position: 6, start: { x: 50, y: 80 },
          moves: [
            { to: { x: 50, y: 75 }, at: 1000, duration: 500 },
            { to: { x: 80, y: 70 }, at: 2500, duration: 500 },
            { to: { x: 55, y: 80 }, at: 3200, duration: 800 },
            { to: { x: 80, y: 70 }, at: 4200, duration: 800 },
          ],
        },
      ],
      ball: {
        start: { x: 50, y: -20 },
        moves: [
          { to: { x: 50, y: 70 }, at: 1000, duration: 1000 },
          { to: { x: 60, y: 15 }, at: 2000, duration: 1000 },
          { to: { x: 10, y: 5 }, at: 3000, duration: 1000 },
          { to: { x: 10, y: -100 }, at: 4000, duration: 1000 },
        ],
      },
    },
    {
      id: "oh-auf-1-serve",
      title: "OH auf 1 - Aufschlag",
      group: "OH auf 1",
      phase: "serve",
      players: [
        {
          role: "OH", position: 1, start: { x: 20, y: 110 },
          moves: [
            { to: { x: 20, y: 70 }, at: 1500, duration: 500 },
          ],
        },
        {
          role: "MB", position: 2, start: { x: 50, y: 5 },
          moves: [
            { to: { x: 50, y: 5 }, at: 1000, duration: 1000 },
          ],
        },
        {
          role: "S", position: 3, start: { x: 80, y: 5 },
          moves: [
            { to: { x: 80, y: 5 }, at: 1000, duration: 1000 },
          ],
        },
        {
          role: "OH", position: 4, start: { x: 20, y: 5 },
          moves: [
            { to: { x: 20, y: 5 }, at: 1000, duration: 1000 },
          ],
        },
        {
          role: "MB", position: 5, start: { x: 80, y: 70 },
          moves: [
            { to: { x: 80, y: 70 }, at: 1000, duration: 500 },
          ],
        },
        {
          role: "L", position: 6, start: { x: 50, y: 75 },
          moves: [
            { to: { x: 50, y: 75 }, at: 1000, duration: 500 },
          ],
        },
      ],
      ball: {
        start: { x: 20, y: 105 },
        moves: [
          { to: { x: 50, y: -50 }, at: 1000, duration: 1000 },
        ],
      },
    },
    {
      id: "oh-auf-1-receive",
      title: "OH auf 1 - Annahme",
      group: "OH auf 1",
      phase: "receive",
      players: [
        {
          role: "OH", position: 1, start: { x: 80, y: 75 },
          moves: [
            { to: { x: 80, y: 70 }, at: 1000, duration: 500 },
            { to: { x: 20, y: 85 }, at: 2000, duration: 800 },
            { to: { x: 10, y: 40 }, at: 3200, duration: 800 },
            { to: { x: 20, y: 70 }, at: 4200, duration: 800 },
          ],
        },
        {
          role: "MB", position: 2, start: { x: 95, y: 33 },
          moves: [
            { to: { x: 95, y: 40 }, at: 1000, duration: 1000 },
            { to: { x: 90, y: 5 }, at: 3000, duration: 1000 },
            { to: { x: 75, y: 20 }, at: 3500, duration: 600 },
            { to: { x: 50, y: 5 }, at: 4200, duration: 800 },
          ],
        },
        {
          role: "S", position: 3, start: { x: 65, y: 15 },
          moves: [
            { to: { x: 40, y: 10 }, at: 3200, duration: 800 },
            { to: { x: 80, y: 5 }, at: 4200, duration: 800 },
          ],
        },
        {
          role: "OH", position: 4, start: { x: 5, y: 33 },
          moves: [
            { to: { x: 5, y: 40 }, at: 1000, duration: 1000 },
            { to: { x: 10, y: 10 }, at: 3000, duration: 1000 },
            { to: { x: 20, y: 5 }, at: 4200, duration: 800 },
          ],
        },
        {
          role: "MB", position: 5, start: { x: 20, y: 75 },
          moves: [
            { to: { x: 20, y: 70 }, at: 1000, duration: 500 },
            { to: { x: 80, y: 85 }, at: 2000, duration: 800 },
            { to: { x: 55, y: 80 }, at: 3200, duration: 800 },
            { to: { x: 80, y: 70 }, at: 4200, duration: 800 },
          ],
        },
        {
          role: "L", position: 6, start: { x: 50, y: 80 },
          moves: [
            { to: { x: 50, y: 75 }, at: 1000, duration: 500 },
            { to: { x: 50, y: 60 }, at: 2500, duration: 500 },
            { to: { x: 35, y: 35 }, at: 3200, duration: 800 },
            { to: { x: 50, y: 75 }, at: 4200, duration: 800 },
          ],
        },
      ],
      ball: {
        start: { x: 50, y: -20 },
        moves: [
          { to: { x: 50, y: 70 }, at: 1000, duration: 1000 },
          { to: { x: 60, y: 15 }, at: 2000, duration: 1000 },
          { to: { x: 10, y: 5 }, at: 3000, duration: 1000 },
          { to: { x: 10, y: -100 }, at: 4000, duration: 1000 },
        ],
      },
    },
    {
      id: "mb-auf-1-serve",
      title: "MB auf 1 - Aufschlag",
      group: "MB auf 1",
      phase: "serve",
      players: [
        {
          role: "MB", position: 1, start: { x: 80, y: 110 },
          moves: [
            { to: { x: 80, y: 70 }, at: 1500, duration: 500 },
          ],
        },
        {
          role: "S", position: 2, start: { x: 80, y: 5 },
          moves: [
            { to: { x: 80, y: 5 }, at: 1000, duration: 1000 },
          ],
        },
        {
          role: "OH", position: 3, start: { x: 20, y: 5 },
          moves: [
            { to: { x: 20, y: 5 }, at: 1000, duration: 1000 },
          ],
        },
        {
          role: "MB", position: 4, start: { x: 50, y: 5 },
          moves: [
            { to: { x: 50, y: 5 }, at: 1000, duration: 1000 },
          ],
        },
        {
          role: "L", position: 5, start: { x: 50, y: 75 },
          moves: [
            { to: { x: 50, y: 75 }, at: 1000, duration: 500 },
          ],
        },
        {
          role: "OH", position: 6, start: { x: 20, y: 70 },
          moves: [
            { to: { x: 20, y: 70 }, at: 1000, duration: 500 },
          ],
        },
      ],
      ball: {
        start: { x: 80, y: 105 },
        moves: [
          { to: { x: 80, y: -50 }, at: 1000, duration: 1000 },
        ],
      },
    },
    {
      id: "mb-auf-1-receive",
      title: "MB auf 1 - Annahme",
      group: "MB auf 1",
      phase: "receive",
      players: [
        {
          role: "MB", position: 1, start: { x: 80, y: 75 },
          moves: [
            { to: { x: 80, y: 70 }, at: 1000, duration: 500 },
            { to: { x: 55, y: 80 }, at: 3200, duration: 800 },
            { to: { x: 80, y: 70 }, at: 4200, duration: 800 },
          ],
        },
        {
          role: "S", position: 2, start: { x: 95, y: 10 },
          moves: [
            { to: { x: 65, y: 15 }, at: 1000, duration: 1000 },
            { to: { x: 40, y: 10 }, at: 3200, duration: 800 },
            { to: { x: 80, y: 5 }, at: 4200, duration: 800 },
          ],
        },
        {
          role: "OH", position: 3, start: { x: 90, y: 33 },
          moves: [
            { to: { x: 95, y: 40 }, at: 1000, duration: 1000 },
            { to: { x: 90, y: 5 }, at: 3000, duration: 1000 },
            { to: { x: 75, y: 20 }, at: 3500, duration: 600 },
            { to: { x: 20, y: 5 }, at: 4200, duration: 800 },
          ],
        },
        {
          role: "MB", position: 4, start: { x: 5, y: 33 },
          moves: [
            { to: { x: 5, y: 40 }, at: 1000, duration: 1000 },
            { to: { x: 10, y: 10 }, at: 3000, duration: 1000 },
            { to: { x: 50, y: 5 }, at: 4200, duration: 800 },
          ],
        },
        {
          role: "L", position: 5, start: { x: 20, y: 75 },
          moves: [
            { to: { x: 20, y: 70 }, at: 1000, duration: 500 },
            { to: { x: 50, y: 60 }, at: 2000, duration: 800 },
            { to: { x: 35, y: 35 }, at: 3200, duration: 800 },
            { to: { x: 50, y: 75 }, at: 4200, duration: 800 },
          ],
        },
        {
          role: "OH", position: 6, start: { x: 50, y: 80 },
          moves: [
            { to: { x: 50, y: 75 }, at: 1000, duration: 500 },
            { to: { x: 20, y: 70 }, at: 2500, duration: 800 },
            { to: { x: 10, y: 40 }, at: 3200, duration: 800 },
            { to: { x: 20, y: 70 }, at: 4200, duration: 800 },
          ],
        },
      ],
      ball: {
        start: { x: 50, y: -20 },
        moves: [
          { to: { x: 50, y: 70 }, at: 1000, duration: 1000 },
          { to: { x: 60, y: 15 }, at: 2000, duration: 1000 },
          { to: { x: 10, y: 5 }, at: 3000, duration: 1000 },
          { to: { x: 10, y: -100 }, at: 4000, duration: 1000 },
        ],
      },
    },
  ],
};
