import { useRef, useState } from "react";
import { scenePath } from "../../app/paths";
import { BlockDefense } from "../../components/BlockDefense/BlockDefense";
import { Feedback } from "../../components/Feedback/Feedback";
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

const TOOLS = ["Blockabwehr", "Feedback"] as const;
type Tool = (typeof TOOLS)[number];

export function SceneTools({ system, scene, role, zones, timeline }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState<{ tool: Tool; time: number }>();
  const link = new URL(scenePath(system, scene.id, role), window.location.origin).href;

  return (
    <div className="tools-row">
      {TOOLS.map((tool) => (
        <button key={tool} onClick={() => {
          timeline.pause();
          setOpen({ tool, time: timeline.getTime() });
          dialog.current?.showModal();
        }}>{tool}</button>
      ))}
      <dialog ref={dialog} className="tools-dialog" aria-labelledby="tools-title" onClose={() => setOpen(undefined)}>
        <div className="tools-body">
          <div className="tools-row">
            <h2 id="tools-title">{open?.tool} · {system.name}</h2>
            <button onClick={() => dialog.current?.close()} aria-label="Schließen">✕</button>
          </div>
          {open?.tool === "Blockabwehr" && <BlockDefense system={system} scene={scene} zones={zones} time={open.time} />}
          {open?.tool === "Feedback" && <Feedback context={`${system.name} · ${scene.title}`} link={link} />}
        </div>
      </dialog>
    </div>
  );
}
