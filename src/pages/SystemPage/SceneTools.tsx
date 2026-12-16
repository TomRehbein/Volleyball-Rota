import { useRef, useState } from "react";
import { scenePath } from "../../app/paths";
import { BlockDefense } from "../../components/BlockDefense/BlockDefense";
import type { Timeline } from "../../engine/useTimeline";
import type { GameSystem, Role, Scene } from "../../model/types";
import "./SceneTools.css";

interface Props {
  system: GameSystem;
  scene: Scene;
  role?: Role;
  zones: boolean;
  timeline: Timeline;
}

export function SceneTools({ system, scene, role, zones, timeline }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [time, setTime] = useState<number>();
  const url = new URL(scenePath(system, scene.id, role), window.location.origin);
  const query = new URLSearchParams({
    title: "Feedback zu " + system.name + " – " + scene.title,
    body: "Mein Feedback:\n\n\n---\nSystem: " + system.name + "\nSzene: " + scene.title + "\n" + url.href,
  });

  return (
    <div className="tools-row">
      <button onClick={() => {
        timeline.pause();
        setTime(timeline.getTime());
        dialog.current?.showModal();
      }}>Blockabwehr</button>
      <a href={"https://github.com/TomRehbein/Volleyball-Rota/issues/new?" + query}
        target="_blank" rel="noopener noreferrer" onClick={timeline.pause}
        title="Öffentliches GitHub-Issue in neuem Tab vorbereiten">
        Feedback ↗
      </a>
      <dialog ref={dialog} className="tools-dialog" aria-labelledby="tools-title" onClose={() => setTime(undefined)}>
        <div className="tools-body">
          <div className="tools-row">
            <h2 id="tools-title">Blockabwehr · {system.name}</h2>
            <button onClick={() => dialog.current?.close()} aria-label="Schließen">✕</button>
          </div>
          {time !== undefined && <BlockDefense system={system} scene={scene} zones={zones} time={time} />}
        </div>
      </dialog>
    </div>
  );
}
