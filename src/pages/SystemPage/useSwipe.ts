import { useEffect, useRef, type RefObject } from "react";

const MIN_DISTANCE_PX = 50;
/** Horizontal distance must dominate vertical distance by this factor, so vertical scrolling never triggers a swipe. */
const DIRECTION_RATIO = 1.5;

interface SwipeHandlers {
  onSwipeLeft?: () => void;
  onSwipeRight?: () => void;
}

export const useSwipe = (ref: RefObject<HTMLElement | null>, handlers: SwipeHandlers): void => {
  /** Latest handlers, read on pointerup: the listeners stay attached, so a re-render mid-swipe keeps the gesture. */
  const handlersRef = useRef(handlers);
  useEffect(() => {
    handlersRef.current = handlers;
  });

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    let start: { x: number; y: number; id: number } | undefined;

    const onDown = (event: PointerEvent): void => {
      start = { x: event.clientX, y: event.clientY, id: event.pointerId };
    };
    const onUp = (event: PointerEvent): void => {
      if (!start || start.id !== event.pointerId) return;
      const dx = event.clientX - start.x;
      const dy = event.clientY - start.y;
      start = undefined;
      if (Math.abs(dx) < MIN_DISTANCE_PX || Math.abs(dx) < DIRECTION_RATIO * Math.abs(dy)) return;
      const { onSwipeLeft, onSwipeRight } = handlersRef.current;
      (dx < 0 ? onSwipeLeft : onSwipeRight)?.();
    };
    const onCancel = (): void => {
      start = undefined;
    };

    element.addEventListener("pointerdown", onDown);
    element.addEventListener("pointerup", onUp);
    element.addEventListener("pointercancel", onCancel);
    return () => {
      element.removeEventListener("pointerdown", onDown);
      element.removeEventListener("pointerup", onUp);
      element.removeEventListener("pointercancel", onCancel);
    };
  }, [ref]);
};
