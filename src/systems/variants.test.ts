import { describe, expect, it } from "vitest";
import { positionAt, sceneDuration } from "../engine/positionAt";
import { SPOT } from "./spots";
import { getSystem, SYSTEMS } from "./index";
import { scenePath, systemFromPath } from "../app/paths";

describe("variants", () => {
  it("lists 4-2 once with three formations and TSC Sparrows last", () => {
    expect(SYSTEMS.filter((s) => s.name.startsWith("4-2")).map((s) => s.id)).toEqual(["4-2"]);
    const system = getSystem("4-2");
    expect(system?.selected).toEqual({ variante: "specialized-v2", besetzung: "mit" });
    expect(system?.variants?.variante?.map((option) => option.id)).toEqual(["specialized-v2", "specialized", "sparrows"]);
    expect(system?.variants?.variante?.map((option) => option.label)).toEqual(["Spezialisiert", "Klassisch", "TSC Sparrows"]);
  });

  it.each(["basic", "libero"])("falls back to the new default for removed 4-2 option %s", (variante) => {
    expect(getSystem("4-2", { variante })).toBe(getSystem("4-2"));
    expect(getSystem(`4-2-${variante}`)).toBe(getSystem("4-2"));
  });

  it.each([
    ["specialized-v2", "spezialisiert"],
    ["specialized", "klassisch"],
    ["sparrows", "tsc-sparrows"],
  ] as const)(
    "keeps old 4-2 bookmarks and round-trips the %s option",
    (variante, slug) => {
      const system = getSystem(`4-2-${variante}`);
      if (!system) throw new Error("Missing 4-2 variant");
      expect(system.selected).toEqual({ variante, besetzung: "mit" });
      const path = scenePath(system, "s-auf-1-serve", "S");
      expect(path).toBe(`/4-2/${slug}/s-auf-1-serve?rolle=S`);
      expect(systemFromPath("4-2", [slug], new URLSearchParams())).toBe(system);
      expect(systemFromPath("4-2", [], new URLSearchParams({ variante }))).toBe(system);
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
  ] as const)("uses the selected 5-1 defense throughout the rotation (libero=%s)", (libero, middle, outside) => {
    const system = getSystem("5-1-libero", libero === "5" ? {} : { libero });
    if (!system) throw new Error("5-1 missing");
    expect(system.selected).toEqual({ libero, besetzung: "mit" });
    const slug = `l-auf-${libero}`;
    expect(scenePath(system, "s-auf-1-serve")).toBe(`/5-1/${slug}/s-auf-1-serve`);
    expect(systemFromPath("5-1", [slug], new URLSearchParams())).toBe(system);
    expect(systemFromPath("5-1-libero", [], new URLSearchParams({ libero }))).toBe(system);
    for (const scene of system.scenes) {
      if (scene.phase === "rotation") continue;
      const end = sceneDuration(scene);
      const roleAt = (spot: typeof middle) =>
        scene.players.find((p) => {
          const { x, y } = positionAt(p, end);
          return x === spot.x && y === spot.y;
        })?.role;
      expect(roleAt(outside), scene.id).toBe("OH");
      const middleServes = scene.phase === "serve" && scene.players.some((p) => p.position === 1 && p.role === "MB");
      expect(roleAt(middle), scene.id).toBe(middleServes ? "MB" : "L");
    }
  });

  it.each([
    ["4-2", { variante: "specialized-v2" }, "MB", "/4-2/spezialisiert/ohne-lib"],
    ["4-2", { variante: "specialized" }, "MB", "/4-2/klassisch/ohne-lib"],
    ["4-2", { variante: "sparrows" }, "S", "/4-2/tsc-sparrows/ohne-lib"],
    ["5-1-libero", { libero: "5" }, "MB", "/5-1/m-auf-5"],
    ["5-1-libero", { libero: "6" }, "MB", "/5-1/m-auf-6"],
  ] as const)("restores the %s player without changing the formation %j", (id, selection, role, path) => {
    const original = getSystem(id, selection);
    const system = getSystem(id, { ...selection, besetzung: "ohne" });
    if (!original || !system) throw new Error("Missing formation");
    expect(scenePath(system, "s-auf-1-receive")).toBe(path + "/s-auf-1-receive");
    const [, base = "", ...segments] = path.split("/");
    expect(systemFromPath(base, segments, new URLSearchParams())).toBe(system);
    expect(system.scenes).toHaveLength(original.scenes.length);
    for (const scene of system.scenes) {
      expect(scene.players).toHaveLength(6);
      expect(scene.players.some((p) => p.role === "L")).toBe(false);
      if (scene.phase === "rotation") continue;
      const before = original.scenes.find((s) => s.id === scene.id);
      if (!before) throw new Error(scene.id);
      expect(scene).toEqual({
        ...before,
        players: before.players.map((p) => p.role === "L" ? { ...p, role } : p),
      });
    }
  });

  it("keeps the middle on 6 for legacy links without a libero", () => {
    const target = getSystem("5-1-libero", { libero: "6", besetzung: "ohne" });
    expect(systemFromPath("5-1", ["ohne-l"], new URLSearchParams())).toBe(target);
    expect(systemFromPath("5-1-libero", [], new URLSearchParams("libero=ohne"))).toBe(target);
  });

  it("ignores variants for systems without them", () => {
    expect(getSystem("6-2", { annahme: "w" })?.selected).toBeUndefined();
  });

  it.each(["w", "4er", "3er"])("round-trips both 6-0 defenses with %s reception", (annahme) => {
    for (const abwehr of ["lange-6", "kurze-6"]) {
      const system = getSystem("6-0", { annahme, abwehr });
      if (!system) throw new Error("6-0 missing");
      const slug = annahme === "w" ? "w-form" : annahme;
      expect(scenePath(system, "abwehr-finte", "U")).toBe(`/6-0/${slug}/${abwehr}/abwehr-finte?rolle=U`);
      expect(systemFromPath("6-0", [slug, abwehr], new URLSearchParams())).toBe(system);
      expect(systemFromPath("6-0", [], new URLSearchParams({ annahme, abwehr }))).toBe(system);
    }
  });

  it("shows different scenes per option", () => {
    const start = (annahme: string) =>
      getSystem("6-0", { annahme })?.scenes.find((s) => s.phase === "receive")?.players.map((p) => p.start);
    expect(start("w")).not.toEqual(start("3er"));
  });
});
