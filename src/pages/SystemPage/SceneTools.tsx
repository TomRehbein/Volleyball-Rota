import { useRef, useState } from "react";
import { scenePath } from "../../app/paths";
import { Feedback } from "../../components/Feedback/Feedback";
import type { Timeline } from "../../engine/useTimeline";
import type { GameSystem, Role, Scene } from "../../model/types";
import "./SceneTools.css";

interface Props {
  system: GameSystem;
  scene: Scene;
  role?: Role;
  timeline: Timeline;
}

export function SceneTools({ system, scene, role, timeline }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const link = new URL(scenePath(system, scene.id, role), window.location.origin).href;

  return (
    <div className="tools-row">
      <button onClick={() => {
        timeline.pause();
        setOpen(true);
        dialog.current?.showModal();
      }}>Feedback</button>
      <dialog ref={dialog} className="tools-dialog" aria-labelledby="tools-title" onClose={() => setOpen(false)}>
        <div className="tools-body">
          <div className="tools-row">
            <h2 id="tools-title">Feedback · {system.name}</h2>
            <button onClick={() => dialog.current?.close()} aria-label="Schließen">✕</button>
          </div>
          {open && <Feedback context={`${system.name} · ${scene.title}`} link={link} />}
        </div>
      </dialog>
    </div>
  );
}
