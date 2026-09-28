import { useEffect } from "react";
import type { Timeline } from "./useTimeline";

export type FrameSource = Pick<Timeline, "getTime" | "subscribe">;

/** Runs `paint` now and on every frame/seek. `paint` must be stable per dependency change (wrap it in useCallback). */
export const useFrame = ({ getTime, subscribe }: FrameSource, paint: (t: number) => void): void => {
  useEffect(() => {
    paint(getTime());
    return subscribe(paint);
  }, [getTime, subscribe, paint]);
};
