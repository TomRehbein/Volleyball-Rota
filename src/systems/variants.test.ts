import { describe, expect, it } from "vitest";
import { positionAt, sceneDuration } from "../engine/positionAt";
import { SPOT } from "./spots";
import { getSystem, SYSTEMS } from "./index";
import { scenePath, variantsFromParams } from "../app/paths";

describe("variants", () => {
  it("lists 4-2 once with three formations and TSC Sparrows last", () => {
    expect(SYSTEMS.filter((s) => s.name.startsWith("4-2")).map((s) => s.id)).toEqual(["4-2"]);
    const system = getSystem("4-2");
    expect(system?.selected).toEqual({ variante: "specialized" });
    expect(system?.variants?.variante?.map((option) => option.id)).toEqual(["specialized", "specialized-v2", "sparrows"]);
    expect(system?.variants?.variante?.map((option) => option.label)).toEqual(["Klassisch", "Spezialisiert", "TSC Sparrows"]);
  });

  it.each(["basic", "libero"])("falls back to the new default for removed 4-2 option %s", (variante) => {
    expect(getSystem("4-2", { variante })).toBe(getSystem("4-2"));
    expect(getSystem(`4-2-${variante}`)).toBe(getSystem("4-2"));
  });

  it.each(["specialized", "specialized-v2", "sparrows"])(
    "keeps old 4-2 bookmarks and round-trips the %s option",
    (variante) => {
      const system = getSystem(`4-2-${variante}`);
      if (!system) throw new Error("Missing 4-2 variant");
      expect(system.selected).toEqual({ variante });
      const path = scenePath(system, "s-auf-1-serve", "S");
      const query = variante === "specialized" ? "" : `variante=${variante}&`;
      expect(path).toBe(`/4-2/s-auf-1-serve?${query}rolle=S`);
      expect(getSystem("4-2", variantsFromParams(new URL(path, "http://x").searchParams))).toBe(system);
    },
  );

  it("resolves the default options when none are requested", () => {
    expect(getSystem("6-0")?.selected).toEqual({ annahme: "w", abwehr: "lange-6" });
  });

  it("resolves requested options and falls back per axis for unknown ones", () => {
    expect(getSystem("6-0", { annahme: "4er", abwehr: "kurze-6" })?.selected).toEqual({ annahme: "4er", abwehr: "kurze-6" });
    expect(getSystem("6-0", { annahme: "gibt-es-nicht", abwehr: "kurze-6" })?.selected).toEqual({ annahme: "w", abwehr: "kurze-6" });
  });

  it.each([
    ["5", SPOT.backLeft, SPOT.backMiddle],
    ["6", SPOT.backMiddle, SPOT.backLeft],
    ["ohne", SPOT.backMiddle, SPOT.backLeft],
  ] as const)("uses the selected 5-1 defense throughout the rotation (libero=%s)", (libero, middle, outside) => {
    const system = getSystem("5-1-libero", libero === "5" ? {} : { libero });
    if (!system) throw new Error("5-1 missing");
    expect(system.selected).toEqual({ libero });
    expect(scenePath(system, "s-auf-1-serve")).toBe(
      "/5-1-libero/s-auf-1-serve" + (libero === "5" ? "" : "?libero=" + libero),
    );
    for (const scene of system.scenes) {
      if (libero === "ohne") {
        expect(scene.players.some((p) => p.role === "L")).toBe(false);
        expect(scene.players.filter((p) => p.role === "MB")).toHaveLength(2);
      }
      if (scene.phase === "rotation") continue;
      const end = sceneDuration(scene);
      const roleAt = (spot: typeof middle) =>
        scene.players.find((p) => {
          const { x, y } = positionAt(p, end);
          return x === spot.x && y === spot.y;
        })?.role;
      expect(roleAt(outside), scene.id).toBe("OH");
      const middleServes = scene.phase === "serve" && scene.players.some((p) => p.position === 1 && p.role === "MB");
      expect(roleAt(middle), scene.id).toBe(libero === "ohne" || middleServes ? "MB" : "L");
    }
  });

  it("ignores variants for systems without them", () => {
    expect(getSystem("6-2", { annahme: "w" })?.selected).toBeUndefined();
  });

  it("puts only non-default options into the URL, and reads them back", () => {
    const system = getSystem("6-0", { abwehr: "kurze-6" });
    if (!system) throw new Error("6-0 missing");
    const path = scenePath(system, "abwehr-finte", "U");
    expect(path).toBe("/6-0/abwehr-finte?abwehr=kurze-6&rolle=U");
    expect(variantsFromParams(new URL(path, "http://x").searchParams)).toEqual({ abwehr: "kurze-6" });
    expect(scenePath(getSystem("6-0") ?? system, "abwehr-finte")).toBe("/6-0/abwehr-finte");
  });

  it("shows different scenes per option", () => {
    const start = (annahme: string) =>
      getSystem("6-0", { annahme })?.scenes.find((s) => s.phase === "receive")?.players.map((p) => p.start);
    expect(start("w")).not.toEqual(start("3er"));
  });
});
