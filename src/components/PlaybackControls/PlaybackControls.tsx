import { useEffect, useState, type CSSProperties } from "react";
import type { Chapter } from "../../model/types";
import { SPEEDS, type Timeline } from "../../engine/useTimeline";
import "./PlaybackControls.css";

interface PlaybackControlsProps {
  timeline: Timeline;
  /** Key moments shown as ticks on the scrubber, e.g. ball contacts. */
  markers?: readonly Chapter[];
}

const formatSpeed = (speed: number): string => `${String(speed).replace(".", ",")}×`;

export const PlaybackControls = ({ timeline, markers = [] }: PlaybackControlsProps) => {
  const { duration, playing, speed, getTime, subscribe, toggle, seek, restart, setSpeed } = timeline;
  const [time, setTime] = useState(getTime);
  const nextSpeed = SPEEDS[(SPEEDS.indexOf(speed) + 1) % SPEEDS.length] ?? speed;

  useEffect(() => {
    setTime(getTime());
    return subscribe(setTime);
  }, [getTime, subscribe]);

  return (
    <div className="playback">
      <button
        type="button"
        className="playback__button playback__button--primary"
        onClick={toggle}
        aria-label={playing ? "Pause" : "Abspielen"}
      >
        {playing ? "❚❚" : "▶"}
      </button>
      <button type="button" className="playback__button" onClick={restart} aria-label="Von vorn">
        ↺
      </button>
      <div className="playback__track">
        <input
          className="playback__scrubber"
          type="range"
          min={0}
          max={duration}
          step={10}
          value={Math.round(time)}
          onChange={(e) => seek(Number(e.currentTarget.value))}
          aria-label="Zeitpunkt"
          aria-valuetext={`${(time / 1000).toFixed(1)} von ${(duration / 1000).toFixed(1)} Sekunden`}
          title="Schrittweise: , und ."
        />
        {duration > 0 && (
          <ul className="playback__markers" aria-hidden="true">
            {markers.map((marker) => (
              <li
                key={`${marker.at}-${marker.label}`}
                className={`playback__marker${marker.at <= time ? " playback__marker--passed" : ""}`}
                style={{ "--at": marker.at / duration } as CSSProperties}
                title={marker.label}
              />
            ))}
          </ul>
        )}
      </div>
      <button
        type="button"
        className="playback__button playback__speed"
        onClick={() => setSpeed(nextSpeed)}
        aria-label={`Geschwindigkeit ${formatSpeed(speed)}, wechseln zu ${formatSpeed(nextSpeed)}`}
      >
        {formatSpeed(speed)}
      </button>
    </div>
  );
};
