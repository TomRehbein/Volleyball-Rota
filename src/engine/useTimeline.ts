import { useCallback, useEffect, useMemo, useRef, useState } from "react";

export const SPEEDS = [0.5, 1, 2] as const;
export type Speed = (typeof SPEEDS)[number];

export type FrameListener = (time: number) => void;

export interface TimelineOptions {
  autoplay?: boolean;
  loop?: boolean;
  /** Changing this value resets the timeline to 0 (and autoplays again if enabled), e.g. the scene id. */
  resetKey?: string;
}

export interface Timeline {
  duration: number;
  playing: boolean;
  speed: Speed;
  /** Current time in ms; read from a ref, does not trigger re-renders. */
  getTime: () => number;
  /** Called on every frame and every seek. Returns an unsubscribe function. */
  subscribe: (listener: FrameListener) => () => void;
  play: () => void;
  pause: () => void;
  toggle: () => void;
  seek: (ms: number) => void;
  restart: () => void;
  setSpeed: (speed: Speed) => void;
}

const prefersReducedMotion = (): boolean =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const useTimeline = (duration: number, options: TimelineOptions = {}): Timeline => {
  const { autoplay = false, loop = false, resetKey } = options;
  const shouldAutoplay = autoplay && !prefersReducedMotion();

  const timeRef = useRef(0);
  const listenersRef = useRef(new Set<FrameListener>());
  const [playing, setPlaying] = useState(shouldAutoplay);
  const [speed, setSpeed] = useState<Speed>(1);

  const emit = useCallback((t: number) => {
    timeRef.current = t;
    listenersRef.current.forEach((listener) => listener(t));
  }, []);

  const seek = useCallback(
    (ms: number) => emit(Math.min(Math.max(ms, 0), duration)),
    [emit, duration],
  );

  const play = useCallback(() => {
    if (timeRef.current >= duration) emit(0);
    setPlaying(true);
  }, [emit, duration]);

  const pause = useCallback(() => setPlaying(false), []);

  const toggle = useCallback(() => (playing ? pause() : play()), [playing, pause, play]);

  const restart = useCallback(() => {
    emit(0);
    setPlaying(true);
  }, [emit]);

  const subscribe = useCallback((listener: FrameListener) => {
    const listeners = listenersRef.current;
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  }, []);

  const getTime = useCallback(() => timeRef.current, []);

  const lastResetKey = useRef(resetKey);
  useEffect(() => {
    if (lastResetKey.current === resetKey) return;
    lastResetKey.current = resetKey;
    emit(0);
    setPlaying(shouldAutoplay);
  }, [resetKey, emit, shouldAutoplay]);

  useEffect(() => {
    if (timeRef.current > duration) emit(duration);
  }, [duration, emit]);

  useEffect(() => {
    if (!playing) return;
    let frame = 0;
    let last: number | undefined;

    const tick = (now: number): void => {
      const delta = last === undefined ? 0 : (now - last) * speed;
      last = now;
      const next = timeRef.current + delta;
      if (next < duration) {
        emit(next);
        frame = requestAnimationFrame(tick);
      } else if (loop && duration > 0) {
        emit(next % duration);
        frame = requestAnimationFrame(tick);
      } else {
        emit(duration);
        setPlaying(false);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [playing, speed, duration, loop, emit]);

  return useMemo(
    () => ({ duration, playing, speed, getTime, subscribe, play, pause, toggle, seek, restart, setSpeed }),
    [duration, playing, speed, getTime, subscribe, play, pause, toggle, seek, restart],
  );
};
