import type { GameSystem } from "../model/types";

export const fourTwoLibero: GameSystem = {
  id: "4-2-libero",
  name: "4-2 · Libero auf 6",
  description: "Libero verteidigt immer die Hinterfeld-Mitte · Zuspiel von 3",
  scenes: [
    {
      id: "s-auf-1-serve",
      title: "S auf 1 - Aufschlag",
      group: "S auf 1",
      phase: "serve",
      players: [
        {
          role: "S", position: 1, start: { x: 80, y: 110 },
          moves: [
            { to: { x: 80, y: 70 }, at: 1500, duration: 500 },
          ],
        },
        {
          role: "OH", position: 2, start: { x: 60, y: 5 },
          moves: [
            { to: { x: 80, y: 5 }, at: 1000, duration: 1000 },
          ],
        },
        {
          role: "MB", position: 3, start: { x: 50, y: 15 },
          moves: [
            { to: { x: 20, y: 5 }, at: 1000, duration: 1000 },
          ],
        },
        {
          role: "S", position: 4, start: { x: 45, y: 5 },
          moves: [
            { to: { x: 50, y: 5 }, at: 1000, duration: 1000 },
          ],
        },
        { role: "OH", position: 5, start: { x: 20, y: 70 }, moves: [] },
        { role: "L", position: 6, start: { x: 50, y: 75 }, moves: [] },
      ],
      ball: {
        start: { x: 80, y: 105 },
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
          role: "S", position: 1, start: { x: 80, y: 75 },
          moves: [
            { to: { x: 80, y: 70 }, at: 1000, duration: 500 },
            { to: { x: 55, y: 80 }, at: 3200, duration: 800 },
            { to: { x: 80, y: 70 }, at: 4200, duration: 800 },
          ],
        },
        {
          role: "OH", position: 2, start: { x: 95, y: 33 },
          moves: [
            { to: { x: 95, y: 40 }, at: 1000, duration: 1000 },
            { to: { x: 90, y: 5 }, at: 3000, duration: 1000 },
            { to: { x: 75, y: 20 }, at: 3500, duration: 600 },
            { to: { x: 80, y: 5 }, at: 4200, duration: 800 },
          ],
        },
        {
          role: "MB", position: 3, start: { x: 8, y: 33 },
          moves: [
            { to: { x: 5, y: 40 }, at: 1000, duration: 1000 },
            { to: { x: 10, y: 10 }, at: 3000, duration: 1000 },
            { to: { x: 20, y: 5 }, at: 4200, duration: 800 },
          ],
        },
        {
          role: "S", position: 4, start: { x: 5, y: 10 },
          moves: [
            { to: { x: 65, y: 15 }, at: 1000, duration: 1000 },
            { to: { x: 40, y: 10 }, at: 3200, duration: 800 },
            { to: { x: 50, y: 5 }, at: 4200, duration: 800 },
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
          role: "L", position: 6, start: { x: 50, y: 80 },
          moves: [
            { to: { x: 50, y: 75 }, at: 1000, duration: 500 },
            { to: { x: 50, y: 55 }, at: 2500, duration: 500 },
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
      id: "a-auf-1-serve",
      title: "A auf 1 - Aufschlag",
      group: "A auf 1",
      phase: "serve",
      players: [
        {
          role: "OH", position: 1, start: { x: 80, y: 110 },
          moves: [
            { to: { x: 80, y: 70 }, at: 1500, duration: 500 },
          ],
        },
        {
          role: "MB", position: 2, start: { x: 60, y: 10 },
          moves: [
            { to: { x: 80, y: 5 }, at: 1000, duration: 1000 },
          ],
        },
        {
          role: "S", position: 3, start: { x: 50, y: 5 },
          moves: [
            { to: { x: 50, y: 5 }, at: 1000, duration: 1000 },
          ],
        },
        {
          role: "OH", position: 4, start: { x: 40, y: 10 },
          moves: [
            { to: { x: 20, y: 5 }, at: 1000, duration: 1000 },
          ],
        },
        {
          role: "L", position: 5, start: { x: 45, y: 75 },
          moves: [
            { to: { x: 50, y: 75 }, at: 1000, duration: 1000 },
          ],
        },
        {
          role: "S", position: 6, start: { x: 50, y: 85 },
          moves: [
            { to: { x: 20, y: 70 }, at: 1000, duration: 1000 },
          ],
        },
      ],
      ball: {
        start: { x: 80, y: 105 },
        moves: [
          { to: { x: 50, y: -50 }, at: 1000, duration: 1000 },
        ],
      },
    },
    {
      id: "a-auf-1-receive",
      title: "A auf 1 - Annahme",
      group: "A auf 1",
      phase: "receive",
      players: [
        {
          role: "OH", position: 1, start: { x: 80, y: 75 },
          moves: [
            { to: { x: 80, y: 70 }, at: 1000, duration: 500 },
            { to: { x: 55, y: 80 }, at: 3200, duration: 800 },
            { to: { x: 80, y: 70 }, at: 4200, duration: 800 },
          ],
        },
        {
          role: "MB", position: 2, start: { x: 95, y: 33 },
          moves: [
            { to: { x: 95, y: 40 }, at: 1000, duration: 1000 },
            { to: { x: 90, y: 5 }, at: 3000, duration: 1000 },
            { to: { x: 75, y: 20 }, at: 3500, duration: 600 },
            { to: { x: 80, y: 5 }, at: 4200, duration: 800 },
          ],
        },
        {
          role: "S", position: 3, start: { x: 65, y: 15 },
          moves: [
            { to: { x: 40, y: 10 }, at: 3200, duration: 800 },
            { to: { x: 50, y: 5 }, at: 4200, duration: 800 },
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
          role: "L", position: 5, start: { x: 20, y: 75 },
          moves: [
            { to: { x: 20, y: 70 }, at: 1000, duration: 500 },
            { to: { x: 10, y: 40 }, at: 3200, duration: 800 },
            { to: { x: 50, y: 75 }, at: 4200, duration: 800 },
          ],
        },
        {
          role: "S", position: 6, start: { x: 50, y: 80 },
          moves: [
            { to: { x: 50, y: 75 }, at: 1000, duration: 500 },
            { to: { x: 50, y: 55 }, at: 2500, duration: 500 },
            { to: { x: 35, y: 35 }, at: 3200, duration: 800 },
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
    {
      id: "m-auf-1-serve",
      title: "M auf 1 - Aufschlag",
      group: "M auf 1",
      phase: "serve",
      players: [
        {
          role: "MB", position: 1, start: { x: 80, y: 110 },
          moves: [
            { to: { x: 80, y: 70 }, at: 1500, duration: 500 },
          ],
        },
        {
          role: "S", position: 2, start: { x: 55, y: 5 },
          moves: [
            { to: { x: 50, y: 5 }, at: 1000, duration: 1000 },
          ],
        },
        {
          role: "OH", position: 3, start: { x: 50, y: 15 },
          moves: [
            { to: { x: 80, y: 5 }, at: 1000, duration: 1000 },
          ],
        },
        {
          role: "MB", position: 4, start: { x: 40, y: 5 },
          moves: [
            { to: { x: 20, y: 5 }, at: 1000, duration: 1000 },
          ],
        },
        {
          role: "S", position: 5, start: { x: 20, y: 75 },
          moves: [
            { to: { x: 20, y: 70 }, at: 1000, duration: 500 },
          ],
        },
        {
          role: "OH", position: 6, start: { x: 50, y: 80 },
          moves: [
            { to: { x: 50, y: 75 }, at: 1000, duration: 500 },
          ],
        },
      ],
      ball: {
        start: { x: 80, y: 105 },
        moves: [
          { to: { x: 50, y: -50 }, at: 1000, duration: 1000 },
        ],
      },
    },
    {
      id: "m-auf-1-receive",
      title: "M auf 1 - Annahme",
      group: "M auf 1",
      phase: "receive",
      players: [
        {
          role: "L", position: 1, start: { x: 80, y: 75 },
          moves: [
            { to: { x: 80, y: 70 }, at: 1000, duration: 500 },
            { to: { x: 55, y: 80 }, at: 3200, duration: 800 },
            { to: { x: 50, y: 75 }, at: 4200, duration: 800 },
          ],
        },
        {
          role: "S", position: 2, start: { x: 95, y: 10 },
          moves: [
            { to: { x: 65, y: 15 }, at: 1000, duration: 1000 },
            { to: { x: 40, y: 10 }, at: 3200, duration: 800 },
            { to: { x: 50, y: 5 }, at: 4200, duration: 800 },
          ],
        },
        {
          role: "OH", position: 3, start: { x: 90, y: 33 },
          moves: [
            { to: { x: 95, y: 40 }, at: 1000, duration: 1000 },
            { to: { x: 90, y: 5 }, at: 3000, duration: 1000 },
            { to: { x: 75, y: 20 }, at: 3500, duration: 600 },
            { to: { x: 80, y: 5 }, at: 4200, duration: 800 },
          ],
        },
        {
          role: "MB", position: 4, start: { x: 5, y: 33 },
          moves: [
            { to: { x: 5, y: 40 }, at: 1000, duration: 1000 },
            { to: { x: 10, y: 10 }, at: 3000, duration: 1000 },
            { to: { x: 20, y: 5 }, at: 4200, duration: 800 },
          ],
        },
        {
          role: "S", position: 5, start: { x: 20, y: 75 },
          moves: [
            { to: { x: 20, y: 70 }, at: 1000, duration: 500 },
            { to: { x: 10, y: 40 }, at: 3200, duration: 800 },
            { to: { x: 20, y: 70 }, at: 4200, duration: 800 },
          ],
        },
        {
          role: "OH", position: 6, start: { x: 50, y: 80 },
          moves: [
            { to: { x: 50, y: 75 }, at: 1000, duration: 500 },
            { to: { x: 50, y: 55 }, at: 2500, duration: 500 },
            { to: { x: 35, y: 35 }, at: 3200, duration: 800 },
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
      id: "rotation",
      title: "Volle Rotation",
      group: "Volle Rotation",
      phase: "rotation",
      players: [
        {
          role: "S", start: { x: 80, y: 110 },
          moves: [
            { to: { x: 80, y: 70 }, at: 1500, duration: 500 },
            { to: { x: 80, y: 75 }, at: 3000, duration: 500 },
            { to: { x: 80, y: 70 }, at: 5000, duration: 500 },
            { to: { x: 55, y: 80 }, at: 7200, duration: 800 },
            { to: { x: 80, y: 70 }, at: 8200, duration: 800 },
            { to: { x: 50, y: 85 }, at: 10000, duration: 500 },
            { to: { x: 20, y: 70 }, at: 12000, duration: 1000 },
            { to: { x: 50, y: 80 }, at: 14000, duration: 500 },
            { to: { x: 50, y: 75 }, at: 16000, duration: 500 },
            { to: { x: 50, y: 55 }, at: 17500, duration: 500 },
            { to: { x: 35, y: 35 }, at: 18200, duration: 800 },
            { to: { x: 20, y: 70 }, at: 19200, duration: 800 },
            { to: { x: 20, y: 75 }, at: 21000, duration: 500 },
            { to: { x: 20, y: 70 }, at: 23000, duration: 500 },
            { to: { x: 20, y: 75 }, at: 25000, duration: 500 },
            { to: { x: 20, y: 70 }, at: 27000, duration: 500 },
            { to: { x: 10, y: 40 }, at: 29200, duration: 800 },
            { to: { x: 20, y: 70 }, at: 30200, duration: 800 },
            { to: { x: 45, y: 5 }, at: 33000, duration: 1000 },
          ],
        },
        {
          role: "OH", start: { x: 60, y: 5 },
          moves: [
            { to: { x: 80, y: 5 }, at: 1000, duration: 1000 },
            { to: { x: 95, y: 33 }, at: 3000, duration: 1000 },
            { to: { x: 95, y: 40 }, at: 5000, duration: 1000 },
            { to: { x: 90, y: 5 }, at: 7000, duration: 1000 },
            { to: { x: 75, y: 20 }, at: 7500, duration: 600 },
            { to: { x: 80, y: 5 }, at: 8200, duration: 800 },
            { to: { x: 80, y: 110 }, at: 10000, duration: 500 },
            { to: { x: 80, y: 70 }, at: 12500, duration: 500 },
            { to: { x: 80, y: 75 }, at: 14000, duration: 500 },
            { to: { x: 80, y: 70 }, at: 16000, duration: 500 },
            { to: { x: 55, y: 80 }, at: 18200, duration: 800 },
            { to: { x: 80, y: 70 }, at: 19200, duration: 800 },
            { to: { x: 50, y: 80 }, at: 21000, duration: 500 },
            { to: { x: 50, y: 75 }, at: 23000, duration: 500 },
            { to: { x: 50, y: 80 }, at: 25000, duration: 500 },
            { to: { x: 50, y: 75 }, at: 27000, duration: 500 },
            { to: { x: 50, y: 55 }, at: 28500, duration: 500 },
            { to: { x: 35, y: 35 }, at: 29200, duration: 800 },
            { to: { x: 80, y: 70 }, at: 30200, duration: 800 },
            { to: { x: 20, y: 70 }, at: 33000, duration: 500 },
          ],
        },
        {
          role: "MB", start: { x: 50, y: 15 },
          moves: [
            { to: { x: 20, y: 5 }, at: 1000, duration: 1000 },
            { to: { x: 8, y: 33 }, at: 3000, duration: 1000 },
            { to: { x: 5, y: 40 }, at: 5000, duration: 1000 },
            { to: { x: 10, y: 10 }, at: 7000, duration: 1000 },
            { to: { x: 20, y: 5 }, at: 8200, duration: 800 },
            { to: { x: 60, y: 10 }, at: 10000, duration: 1000 },
            { to: { x: 80, y: 5 }, at: 12000, duration: 1000 },
            { to: { x: 95, y: 33 }, at: 14000, duration: 1000 },
            { to: { x: 95, y: 40 }, at: 16000, duration: 1000 },
            { to: { x: 90, y: 5 }, at: 18000, duration: 1000 },
            { to: { x: 75, y: 20 }, at: 18500, duration: 600 },
            { to: { x: 80, y: 5 }, at: 19200, duration: 800 },
            { to: { x: 80, y: 110 }, at: 21000, duration: 1000 },
            { to: { x: 80, y: 70 }, at: 23500, duration: 500 },
            { to: { x: -30, y: 50 }, at: 25000, duration: 500 },
          ],
        },
        {
          role: "S", start: { x: 45, y: 5 },
          moves: [
            { to: { x: 50, y: 5 }, at: 1000, duration: 1000 },
            { to: { x: 5, y: 10 }, at: 3000, duration: 1000 },
            { to: { x: 65, y: 15 }, at: 5000, duration: 1000 },
            { to: { x: 40, y: 10 }, at: 7200, duration: 800 },
            { to: { x: 50, y: 5 }, at: 8200, duration: 800 },
            { to: { x: 50, y: 5 }, at: 10000, duration: 1000 },
            { to: { x: 65, y: 15 }, at: 14000, duration: 800 },
            { to: { x: 40, y: 10 }, at: 18200, duration: 800 },
            { to: { x: 50, y: 5 }, at: 19200, duration: 800 },
            { to: { x: 55, y: 5 }, at: 21000, duration: 1000 },
            { to: { x: 50, y: 5 }, at: 23000, duration: 1000 },
            { to: { x: 95, y: 10 }, at: 25000, duration: 1000 },
            { to: { x: 65, y: 15 }, at: 27000, duration: 1000 },
            { to: { x: 40, y: 10 }, at: 29200, duration: 800 },
            { to: { x: 50, y: 5 }, at: 30200, duration: 800 },
            { to: { x: 50, y: 5 }, at: 30200, duration: 800 },
            { to: { x: 80, y: 110 }, at: 33000, duration: 500 },
          ],
        },
        {
          role: "OH", start: { x: 20, y: 70 },
          moves: [
            { to: { x: 20, y: 75 }, at: 3000, duration: 500 },
            { to: { x: 20, y: 70 }, at: 5000, duration: 500 },
            { to: { x: 10, y: 40 }, at: 7200, duration: 800 },
            { to: { x: 20, y: 70 }, at: 8200, duration: 800 },
            { to: { x: 40, y: 10 }, at: 10000, duration: 1000 },
            { to: { x: 20, y: 5 }, at: 12000, duration: 1000 },
            { to: { x: 5, y: 33 }, at: 14000, duration: 1000 },
            { to: { x: 5, y: 40 }, at: 16000, duration: 1000 },
            { to: { x: 10, y: 10 }, at: 18000, duration: 1000 },
            { to: { x: 20, y: 5 }, at: 19200, duration: 800 },
            { to: { x: 50, y: 15 }, at: 21000, duration: 1000 },
            { to: { x: 80, y: 5 }, at: 23000, duration: 1000 },
            { to: { x: 90, y: 33 }, at: 25000, duration: 1000 },
            { to: { x: 95, y: 40 }, at: 27000, duration: 1000 },
            { to: { x: 90, y: 5 }, at: 29000, duration: 1000 },
            { to: { x: 75, y: 20 }, at: 29500, duration: 600 },
            { to: { x: 80, y: 5 }, at: 30200, duration: 800 },
            { to: { x: 60, y: 5 }, at: 33000, duration: 1000 },
          ],
        },
        {
          role: "MB", start: { x: -30, y: 50 },
          moves: [
            { to: { x: 40, y: 5 }, at: 21000, duration: 1000 },
            { to: { x: 20, y: 5 }, at: 23000, duration: 1000 },
            { to: { x: 5, y: 33 }, at: 25000, duration: 1000 },
            { to: { x: 5, y: 40 }, at: 27000, duration: 1000 },
            { to: { x: 10, y: 10 }, at: 29000, duration: 1000 },
            { to: { x: 20, y: 5 }, at: 30200, duration: 800 },
            { to: { x: 50, y: 15 }, at: 33000, duration: 1000 },
          ],
        },
        {
          role: "L", start: { x: 50, y: 75 },
          moves: [
            { to: { x: 50, y: 80 }, at: 3000, duration: 500 },
            { to: { x: 50, y: 75 }, at: 5000, duration: 500 },
            { to: { x: 50, y: 55 }, at: 6500, duration: 500 },
            { to: { x: 35, y: 35 }, at: 7200, duration: 800 },
            { to: { x: 50, y: 75 }, at: 8200, duration: 800 },
            { to: { x: 45, y: 75 }, at: 10000, duration: 500 },
            { to: { x: 50, y: 75 }, at: 12000, duration: 1000 },
            { to: { x: 20, y: 75 }, at: 14000, duration: 500 },
            { to: { x: 20, y: 70 }, at: 16000, duration: 500 },
            { to: { x: 10, y: 40 }, at: 18200, duration: 800 },
            { to: { x: 50, y: 75 }, at: 19200, duration: 800 },
            { to: { x: -30, y: 50 }, at: 21000, duration: 800 },
            { to: { x: 80, y: 75 }, at: 25000, duration: 500 },
            { to: { x: 80, y: 70 }, at: 27000, duration: 500 },
            { to: { x: 55, y: 80 }, at: 29200, duration: 800 },
            { to: { x: 50, y: 75 }, at: 30200, duration: 800 },
            { to: { x: 50, y: 75 }, at: 33000, duration: 500 },
          ],
        },
      ],
      ball: {
        start: { x: 80, y: 105 },
        moves: [
          { to: { x: 50, y: -50 }, at: 1000, duration: 1000 },
          { to: { x: 50, y: -20 }, at: 3000, duration: 1000 },
          { to: { x: 50, y: 70 }, at: 5000, duration: 1000 },
          { to: { x: 60, y: 15 }, at: 6000, duration: 1000 },
          { to: { x: 10, y: 5 }, at: 7000, duration: 1000 },
          { to: { x: 10, y: -100 }, at: 8000, duration: 1000 },
          { to: { x: 80, y: 105 }, at: 10000, duration: 1000 },
          { to: { x: 50, y: -50 }, at: 12000, duration: 1000 },
          { to: { x: 50, y: -20 }, at: 14000, duration: 1000 },
          { to: { x: 50, y: 70 }, at: 16000, duration: 1000 },
          { to: { x: 60, y: 15 }, at: 17000, duration: 1000 },
          { to: { x: 10, y: 5 }, at: 18000, duration: 1000 },
          { to: { x: 10, y: -100 }, at: 19000, duration: 1000 },
          { to: { x: 80, y: 105 }, at: 21000, duration: 1000 },
          { to: { x: 50, y: -50 }, at: 23000, duration: 1000 },
          { to: { x: 50, y: -20 }, at: 25000, duration: 1000 },
          { to: { x: 50, y: 70 }, at: 27000, duration: 1000 },
          { to: { x: 60, y: 15 }, at: 28000, duration: 1000 },
          { to: { x: 10, y: 5 }, at: 29000, duration: 1000 },
          { to: { x: 10, y: -100 }, at: 30000, duration: 1000 },
          { to: { x: 80, y: 105 }, at: 33000, duration: 1000 },
        ],
      },
    },
  ],
};
