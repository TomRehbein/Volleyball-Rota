import type { Role } from "./types";

export interface RoleStyle {
  label: string;
  name: string;
  color: string;
  textColor: string;
}

export const ROLES: Record<Role, RoleStyle> = {
  S: { label: "S", name: "Zuspiel", color: "#dc2626", textColor: "#ffffff" },
  OH: { label: "A", name: "Außenangriff", color: "#2563eb", textColor: "#ffffff" },
  MB: { label: "M", name: "Mitte", color: "#16a34a", textColor: "#ffffff" },
  OPP: { label: "D", name: "Diagonal", color: "#ea580c", textColor: "#ffffff" },
  L: { label: "L", name: "Libero", color: "#111827", textColor: "#ffffff" },
};
