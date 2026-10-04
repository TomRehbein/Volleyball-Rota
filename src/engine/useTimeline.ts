import { useCallback, useEffect, useMemo, useRef, useState } from "react";

export const SPEEDS = [0.5, 1, 2] as const;
export type Speed = (typeof SPEEDS)[number];

export type FrameListener = (time: number) => void;

export interface TimelineOptions {
  autoplay?: boolean;
  loop?: boolean;
  /** Changing this value resets the timeline to 0 (and autoplays if enabled, even with reduced motion), e.g. the scene id. */
  resetKey?: string;
  /** Playback pauses when it reaches one of these times (learning mode). */
  stops?: readonly number[];
  /** Playback slows down shortly before and after these times (learning mode). */
  slowMotion?: readonly number[];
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
  /** Pauses and moves by `ms` (negative = back). */
  step: (ms: number) => void;
  restart: () => void;
  setSpeed: (speed: Speed) => void;
}

/** Slow motion window around a time and its speed factor. */
const SLOW_BEFORE_MS = 450;
const SLOW_AFTER_MS = 150;
const SLOW_FACTOR = 0.3;

const NONE: readonly number[] = [];

/** Playback speed factor at t: slower shortly before and after each of `times`. */
export const slowFactor = (times: readonly number[], t: number): number =>
  times.some((c) => t >= c - SLOW_BEFORE_MS && t <= c + SLOW_AFTER_MS) ? SLOW_FACTOR : 1;

/** The first stop crossed when advancing from `current` to `next`; resuming from a stop does not stop there again. */
export const crossedStop = (stops: readonly number[], current: number, next: number): number | undefined =>
  stops.find((s) => current < s && s <= next);

const prefersReducedMotion = (): boolean =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const useTimeline = (duration: number, options: TimelineOptions = {}): Timeline => {
  const { autoplay = false, loop = false, resetKey, stops = NONE, slowMotion = NONE } = options;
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

  const step = useCallback(
    (ms: number) => {
      setPlaying(false);
      seek(timeRef.current + ms);
    },
    [seek],
  );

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
    // Picking a scene is an explicit request to watch it, so reduced motion only blocks autoplay on page load.
    setPlaying(autoplay);
  }, [resetKey, emit, autoplay]);

  useEffect(() => {
    if (timeRef.current > duration) emit(duration);
  }, [duration, emit]);

  useEffect(() => {
    if (!playing) return;
    let frame = 0;
    let last: number | undefined;

    const tick = (now: number): void => {
      const current = timeRef.current;
      const delta = last === undefined ? 0 : (now - last) * speed * slowFactor(slowMotion, current);
      last = now;
      const next = current + delta;
      const stop = crossedStop(stops, current, next);
      if (stop !== undefined && stop < duration) {
        emit(stop);
        setPlaying(false);
      } else if (next < duration) {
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
  }, [playing, speed, duration, loop, emit, stops, slowMotion]);

  return useMemo(
    () => ({ duration, playing, speed, getTime, subscribe, play, pause, toggle, seek, step, restart, setSpeed }),
    [duration, playing, speed, getTime, subscribe, play, pause, toggle, seek, step, restart],
  );
};
