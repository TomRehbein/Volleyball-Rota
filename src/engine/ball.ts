import type { BallAction, Contact, Point } from "../model/types";

/** Ball height in metres at the moment of a contact. */
const CONTACT_HEIGHT: Record<BallAction, number> = {
  serve: 2.8,
  pass: 0.8,
  set: 2.6,
  attack: 3,
  dig: 0.5,
  block: 2.6,
  land: 0,
};

/** Extra height in metres at the top of the arc after a contact of this kind. */
const ARC_HEIGHT: Record<BallAction, number> = {
  serve: 1.2,
  pass: 4.5,
  set: 2.5,
  attack: 0,
  dig: 3.5,
  block: 1,
  land: 0,
};

/** The server holds the ball this long before the serve; it stays visible this long after landing. */
export const HOLD_MS = 700;
export const LAND_MS = 500;

export interface BallState {
  /** Position on the floor (where the shadow is). */
  ground: Point;
  /** Height above the floor in metres. */
  height: number;
}

const lerp = (a: number, b: number, p: number): number => a + (b - a) * p;

/** Ball position and height at t; undefined while the ball is out of play. */
export const ballAt = (contacts: readonly Contact[], t: number): BallState | undefined => {
  let index = -1;
  for (let i = contacts.length - 1; i >= 0; i--) {
    if ((contacts[i] as Contact).at <= t) {
      index = i;
      break;
    }
  }

  const current = contacts[index];
  const next = contacts[index + 1];
  const held = (contact: Contact): BallState => ({ ground: contact.point, height: contact.action === "serve" ? 1 : CONTACT_HEIGHT[contact.action] });

  if (!current || current.action === "land") {
    if (next && t >= next.at - HOLD_MS) return held(next);
    if (current && t <= current.at + LAND_MS) return { ground: current.point, height: 0 };
    return undefined;
  }
  if (!next) return { ground: current.point, height: CONTACT_HEIGHT[current.action] };

  const p = next.at === current.at ? 1 : (t - current.at) / (next.at - current.at);
  return {
    ground: { x: lerp(current.point.x, next.point.x, p), y: lerp(current.point.y, next.point.y, p) },
    height:
      lerp(CONTACT_HEIGHT[current.action], CONTACT_HEIGHT[next.action], p) + 4 * ARC_HEIGHT[current.action] * p * (1 - p),
  };
};
