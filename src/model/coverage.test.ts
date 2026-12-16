import { expect, it } from "vitest";
import { getSystem } from "../systems";
import { coverageStops } from "./coverage";

it("pauses only on our own hits, including counterattacks and full rotations", () => {
  const scenes = getSystem("5-1-libero")!.scenes;
  const stops = (id: string) => coverageStops(scenes.find((s) => s.id === id)!);
  expect(stops("s-auf-1-serve")).toEqual([]);
  expect(stops("s-auf-1-receive")).toEqual([4600]);
  expect(stops("abwehr-aussen")).toEqual([4400]);
  expect(coverageStops(scenes.find((s) => s.phase === "rotation")!)).toHaveLength(6);
});
