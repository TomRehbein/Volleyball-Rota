import { describe, expect, it } from "vitest";
import type { Scene } from "../../model/types";
import { captionAt } from "./SceneCaption";

const base: Omit<Scene, "chapters"> = {
  id: "x",
  title: "X",
  group: "X",
  phase: "receive",
  players: [],
  contacts: [
    { at: 1000, action: "serve", point: { x: 50, y: -120 } },
    { at: 2400, action: "pass", point: { x: 50, y: 75 }, player: 0 },
  ],
};

describe("captionAt", () => {
  it("names the latest ball contact", () => {
    expect(captionAt(base, 0)).toBe("Aufstellung");
    expect(captionAt(base, 1500)).toBe("Aufschlag Gegner");
    expect(captionAt(base, 2400)).toBe("Annahme");
  });

  it("prefixes the chapter and ignores contacts from earlier chapters", () => {
    const scene: Scene = { ...base, chapters: [{ at: 0, label: "S auf 1" }, { at: 2000, label: "Rotation" }] };
    expect(captionAt(scene, 1500)).toBe("S auf 1 · Aufschlag Gegner");
    expect(captionAt(scene, 2100)).toBe("Rotation");
    expect(captionAt(scene, 2500)).toBe("Rotation · Annahme");
  });
});
