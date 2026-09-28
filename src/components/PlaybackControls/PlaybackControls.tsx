import { useEffect, useState, type ReactNode } from "react";
import { SPEEDS, type Timeline } from "../../engine/useTimeline";
import "./PlaybackControls.css";

interface PlaybackControlsProps {
  timeline: Timeline;
  /** Extra controls appended to the row, e.g. view toggles. */
  children?: ReactNode;
}

const formatSpeed = (speed: number): string => `${String(speed).replace(".", ",")}×`;

export const PlaybackControls = ({ timeline, children }: PlaybackControlsProps) => {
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
      />
      <button
        type="button"
        className="playback__button playback__speed"
        onClick={() => setSpeed(nextSpeed)}
        aria-label={`Geschwindigkeit ${formatSpeed(speed)}, wechseln zu ${formatSpeed(nextSpeed)}`}
      >
        {formatSpeed(speed)}
      </button>
      {children}
    </div>
  );
};
