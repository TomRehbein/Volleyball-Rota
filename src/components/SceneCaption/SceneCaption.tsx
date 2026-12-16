import { useEffect, useState } from "react";
import { ownAttack } from "../../model/coverage";
import type { Scene } from "../../model/types";
import { contactLabel } from "../../model/actions";
import type { FrameSource } from "../../engine/useFrame";
import "./SceneCaption.css";

interface SceneCaptionProps {
  scene: Scene;
  timeline: FrameSource;
  coverage?: boolean;
}

const lastBefore = <T extends { at: number }>(items: readonly T[] | undefined, t: number): T | undefined =>
  items?.findLast((item) => item.at <= t);

/** What is happening right now: the chapter (full rotation) and the latest ball contact. */
export const captionAt = (scene: Scene, t: number, coverage = false): string => {
  const chapter = lastBefore(scene.chapters, t);
  const contact = lastBefore(scene.contacts, t);
  const current = contact && (!chapter || contact.at >= chapter.at) ? contact : undefined;
  const action = current && (coverage && ownAttack(current) ? "Angriffssicherung" : contactLabel(current));
  if (!chapter) return action ?? "Aufstellung";
  return action ? `${chapter.label} · ${action}` : chapter.label;
};

export const SceneCaption = ({ scene, coverage, timeline: { getTime, subscribe } }: SceneCaptionProps) => {
  const [caption, setCaption] = useState(() => captionAt(scene, getTime(), coverage));

  useEffect(() => {
    const update = (t: number): void => setCaption(captionAt(scene, t, coverage));
    update(getTime());
    return subscribe(update);
  }, [scene, coverage, getTime, subscribe]);

  return (
    <p className="scene-caption" aria-live="polite">
      {caption}
    </p>
  );
};
