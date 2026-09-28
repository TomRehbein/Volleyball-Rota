import { describe, expect, it } from "vitest";
import { getSystem } from "./index";
import { scenePath, variantsFromParams } from "../app/paths";

describe("variants", () => {
  it("resolves the default options when none are requested", () => {
    expect(getSystem("6-0")?.selected).toEqual({ annahme: "w", abwehr: "lange-6" });
  });

  it("resolves requested options and falls back per axis for unknown ones", () => {
    expect(getSystem("6-0", { annahme: "4er", abwehr: "kurze-6" })?.selected).toEqual({ annahme: "4er", abwehr: "kurze-6" });
    expect(getSystem("6-0", { annahme: "gibt-es-nicht", abwehr: "kurze-6" })?.selected).toEqual({ annahme: "w", abwehr: "kurze-6" });
  });

  it("ignores variants for systems without them", () => {
    expect(getSystem("5-1-libero", { annahme: "w" })?.selected).toBeUndefined();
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
