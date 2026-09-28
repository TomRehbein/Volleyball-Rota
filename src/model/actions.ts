import type { BallAction, Contact } from "./types";

export const ACTION_LABELS: Record<BallAction, string> = {
  serve: "Aufschlag",
  pass: "Annahme",
  set: "Zuspiel",
  attack: "Angriff",
  dig: "Abwehr",
  block: "Block",
  land: "Ball landet",
};

/** "Aufschlag Gegner" for the opponent's serve, otherwise the plain action. */
export const contactLabel = ({ action, player }: Contact): string =>
  action === "serve" && player === undefined ? "Aufschlag Gegner" : ACTION_LABELS[action];
