import type { Role } from "../../model/types";

/** `base`, plus `base--focused` or `base--dimmed` while a role is highlighted. */
export const focusClass = (base: string, focusRole: Role | undefined, role: Role): string =>
  focusRole === undefined ? base : `${base} ${base}--${focusRole === role ? "focused" : "dimmed"}`;
