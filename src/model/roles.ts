import type { Role } from "./types";

export interface RoleStyle {
  label: string;
  name: string;
  color: string;
  textColor: string;
}

/** Okabe-Ito colours: distinguishable with every common colour vision deficiency; the letter is the second cue. */
export const ROLES: Record<Role, RoleStyle> = {
  S: { label: "S", name: "Zuspiel", color: "#d55e00", textColor: "#111827" },
  OH: { label: "A", name: "Außenangriff", color: "#56b4e9", textColor: "#111827" },
  MB: { label: "M", name: "Mitte", color: "#009e73", textColor: "#111827" },
  OPP: { label: "D", name: "Diagonal", color: "#cc79a7", textColor: "#111827" },
  L: { label: "L", name: "Libero", color: "#f0e442", textColor: "#111827" },
  U: { label: "U", name: "Universal", color: "#0072b2", textColor: "#ffffff" },
};
