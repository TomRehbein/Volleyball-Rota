import type { Contact, Scene } from "./types";

export const ownAttack = (contact: Contact) => contact.action === "attack" && contact.player !== undefined;

export const coverageStops = (scene: Scene) => scene.contacts?.filter(ownAttack).map((c) => c.at) ?? [];
