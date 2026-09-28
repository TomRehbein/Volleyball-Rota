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

/** Opponent touches (no own player) are marked, e.g. "Angriff Gegner". */
export const contactLabel = ({ action, player }: Contact): string =>
  player === undefined && action !== "land" ? `${ACTION_LABELS[action]} Gegner` : ACTION_LABELS[action];
