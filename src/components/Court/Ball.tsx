import { useCallback, useRef } from "react";
import type { Contact } from "../../model/types";
import { ballAt } from "../../engine/ball";
import { useFrame, type FrameSource } from "../../engine/useFrame";
import { BALL_RADIUS, HEIGHT_OFFSET_PER_M, PLAYER_RADIUS, translate } from "./geometry";

interface BallProps {
  contacts: readonly Contact[];
  timeline: FrameSource;
}

const PULSE_MS = 550;

/** Pseudo-3D ball: shadow on the floor, ball lifted and scaled by its height, plus a ring pulse at every touch. */
export const Ball = ({ contacts, timeline }: BallProps) => {
  const shadowRef = useRef<SVGEllipseElement>(null);
  const ballRef = useRef<SVGGElement>(null);
  const pulseRefs = useRef<(SVGCircleElement | null)[]>([]);

  const paint = useCallback(
    (t: number) => {
      const state = ballAt(contacts, t);
      const shadow = shadowRef.current;
      const ball = ballRef.current;
      if (shadow && ball) {
        shadow.setAttribute("visibility", state ? "visible" : "hidden");
        ball.setAttribute("visibility", state ? "visible" : "hidden");
        if (state) {
          const { ground, height } = state;
          shadow.setAttribute("cx", ground.x.toFixed(2));
          shadow.setAttribute("cy", ground.y.toFixed(2));
          shadow.setAttribute("opacity", Math.max(0.1, 0.45 - height * 0.04).toFixed(2));
          const scale = 1 + height / 12;
          ball.setAttribute("transform", `${translate({ x: ground.x, y: ground.y - height * HEIGHT_OFFSET_PER_M })} scale(${scale.toFixed(3)})`);
        }
      }

      contacts.forEach((contact, i) => {
        const pulse = pulseRefs.current[i];
        if (!pulse) return;
        const age = t - contact.at;
        const active = age >= 0 && age < PULSE_MS;
        pulse.setAttribute("visibility", active ? "visible" : "hidden");
        if (!active) return;
        const p = age / PULSE_MS;
        pulse.setAttribute("r", (PLAYER_RADIUS + p * 6).toFixed(2));
        pulse.setAttribute("opacity", (0.9 * (1 - p)).toFixed(2));
      });
    },
    [contacts],
  );
  useFrame(timeline, paint);

  return (
    <g className="court__ball-layer" aria-hidden="true">
      {contacts.map((contact, i) =>
        contact.player === undefined ? null : (
          <circle
            key={i}
            ref={(el) => {
              pulseRefs.current[i] = el;
            }}
            className="court__pulse"
            cx={contact.point.x}
            cy={contact.point.y}
            visibility="hidden"
          />
        ),
      )}
      <ellipse ref={shadowRef} className="court__ball-shadow" rx={BALL_RADIUS} ry={BALL_RADIUS * 0.6} visibility="hidden" />
      <g ref={ballRef} className="court__ball" visibility="hidden">
        <circle r={BALL_RADIUS} />
        <path d={`M${-BALL_RADIUS} 0 Q0 -1.3 ${BALL_RADIUS} 0 M0 ${-BALL_RADIUS} Q1.3 0 0 ${BALL_RADIUS}`} />
      </g>
    </g>
  );
};
