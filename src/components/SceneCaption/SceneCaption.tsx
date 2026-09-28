import { useEffect, useState } from "react";
import type { Scene } from "../../model/types";
import { contactLabel } from "../../model/actions";
import type { FrameSource } from "../../engine/useFrame";
import "./SceneCaption.css";

interface SceneCaptionProps {
  scene: Scene;
  timeline: FrameSource;
}

const lastBefore = <T extends { at: number }>(items: readonly T[] | undefined, t: number): T | undefined =>
  items?.findLast((item) => item.at <= t);

/** What is happening right now: the chapter (full rotation) and the latest ball contact. */
export const captionAt = (scene: Scene, t: number): string => {
  const chapter = lastBefore(scene.chapters, t);
  const contact = lastBefore(scene.contacts, t);
  const action = contact && (!chapter || contact.at >= chapter.at) ? contactLabel(contact) : undefined;
  if (!chapter) return action ?? "Aufstellung";
  return action ? `${chapter.label} · ${action}` : chapter.label;
};

export const SceneCaption = ({ scene, timeline: { getTime, subscribe } }: SceneCaptionProps) => {
  const [caption, setCaption] = useState(() => captionAt(scene, getTime()));

  useEffect(() => {
    const update = (t: number): void => setCaption(captionAt(scene, t));
    update(getTime());
    return subscribe(update);
  }, [scene, getTime, subscribe]);

  return (
    <p className="scene-caption" aria-live="polite">
      {caption}
    </p>
  );
};
