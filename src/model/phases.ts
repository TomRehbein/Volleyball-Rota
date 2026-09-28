import type { Phase } from "./types";

export const PHASE_LABELS: Record<Phase, string> = {
  serve: "Aufschlag",
  receive: "Annahme",
  defense: "Abwehr",
  rotation: "Ablauf",
};
