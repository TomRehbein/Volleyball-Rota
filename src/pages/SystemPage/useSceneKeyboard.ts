import { useEffect } from "react";
import { useNavigate } from "react-router";

interface SceneKeyboardOptions {
  prevPath?: string;
  nextPath?: string;
  togglePlayback: () => void;
  /** Frame stepping with `,` (back) and `.` (forward). */
  step: (ms: number) => void;
}

const STEP_MS = 100;

const TEXT_CONTROLS = new Set(["INPUT", "SELECT", "TEXTAREA"]);

const handlesKeyItself = (target: EventTarget | null, key: string): boolean => {
  if (!(target instanceof HTMLElement)) return false;
  if (target.isContentEditable || TEXT_CONTROLS.has(target.tagName)) return true;
  return key === " " && target.tagName === "BUTTON";
};

export const useSceneKeyboard = ({ prevPath, nextPath, togglePlayback, step }: SceneKeyboardOptions): void => {
  const navigate = useNavigate();

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent): void => {
      if (document.querySelector("dialog[open]")) return;
      if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      if (handlesKeyItself(event.target, event.key)) return;

      const action =
        event.key === "ArrowLeft" && prevPath
          ? () => navigate(prevPath)
          : event.key === "ArrowRight" && nextPath
            ? () => navigate(nextPath)
            : event.key === " "
              ? togglePlayback
              : event.key === ","
                ? () => step(-STEP_MS)
                : event.key === "."
                  ? () => step(STEP_MS)
                  : undefined;
      if (!action) return;
      event.preventDefault();
      action();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [prevPath, nextPath, togglePlayback, step, navigate]);
};
