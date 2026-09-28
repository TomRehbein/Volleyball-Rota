import { useCallback, useMemo, useRef } from "react";
import type { Contact, Scene } from "../../model/types";
import { courtPositionAt, isInOrder, OVERLAP_PAIRS } from "../../model/rules";
import { positionAt } from "../../engine/positionAt";
import { useFrame, type FrameSource } from "../../engine/useFrame";

interface OverlapOverlayProps {
  scene: Scene;
  timeline: FrameSource;
}

const SHOW_BEFORE_MS = 1800;
const HOLD_AFTER_MS = 300;
const FADE_MS = 600;

const serveWindow = (serves: readonly Contact[], t: number): Contact | undefined =>
  serves.find((serve) => t >= serve.at - SHOW_BEFORE_MS && t <= serve.at + HOLD_AFTER_MS + FADE_MS);

/**
 * Around every serve: lines between the neighbours that must keep their order (receiving team), green while in order,
 * red when overlapping. The serving team may stand anywhere, which is stated instead.
 */
export const OverlapOverlay = ({ scene, timeline }: OverlapOverlayProps) => {
  const groupRef = useRef<SVGGElement>(null);
  const lineRefs = useRef<(SVGLineElement | null)[]>([]);
  const labelRef = useRef<SVGTextElement>(null);
  const serves = useMemo(() => (scene.contacts ?? []).filter((c) => c.action === "serve"), [scene]);

  const paint = useCallback(
    (t: number) => {
      const group = groupRef.current;
      const label = labelRef.current;
      if (!group || !label) return;
      const serve = serveWindow(serves, t);
      group.setAttribute("visibility", serve ? "visible" : "hidden");
      if (!serve) return;

      const fade = Math.min(1, Math.max(0, 1 - (t - serve.at - HOLD_AFTER_MS) / FADE_MS));
      group.setAttribute("opacity", fade.toFixed(2));

      const receiving = serve.player === undefined;
      let faults = 0;
      OVERLAP_PAIRS.forEach((pair, i) => {
        const line = lineRefs.current[i];
        if (!line) return;
        const a = scene.players.find((p) => courtPositionAt(p, serve.at) === pair.a);
        const b = scene.players.find((p) => courtPositionAt(p, serve.at) === pair.b);
        if (!receiving || !a || !b) {
          line.setAttribute("visibility", "hidden");
          return;
        }
        const pa = positionAt(a, t);
        const pb = positionAt(b, t);
        const ok = isInOrder(pair, pa, pb);
        if (!ok) faults++;
        line.setAttribute("visibility", "visible");
        line.setAttribute("x1", pa.x.toFixed(2));
        line.setAttribute("y1", pa.y.toFixed(2));
        line.setAttribute("x2", pb.x.toFixed(2));
        line.setAttribute("y2", pb.y.toFixed(2));
        line.classList.toggle("court__overlap-line--fault", !ok);
      });
      label.textContent = receiving
        ? faults === 0
          ? "Rotationsordnung eingehalten ✓"
          : `Überlappung! ${faults} Paar${faults === 1 ? "" : "e"} falsch`
        : "Eigener Aufschlag: freie Aufstellung";
      label.classList.toggle("court__overlap-label--fault", faults > 0);
    },
    [scene, serves],
  );
  useFrame(timeline, paint);

  return (
    <g ref={groupRef} className="court__overlap" visibility="hidden" aria-hidden="true">
      {OVERLAP_PAIRS.map((pair, i) => (
        <line
          key={`${pair.a}-${pair.b}`}
          ref={(el) => {
            lineRefs.current[i] = el;
          }}
          className={`court__overlap-line court__overlap-line--${pair.kind}`}
        />
      ))}
      <text ref={labelRef} className="court__overlap-label" x={50} y={-8.5} />
    </g>
  );
};
