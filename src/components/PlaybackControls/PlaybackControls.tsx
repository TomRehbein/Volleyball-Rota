import { useEffect, useState } from "react";
import { SPEEDS, type Timeline } from "../../engine/useTimeline";
import "./PlaybackControls.css";

interface PlaybackControlsProps {
  timeline: Timeline;
}

const formatSpeed = (speed: number): string => `${String(speed).replace(".", ",")}×`;

export const PlaybackControls = ({ timeline }: PlaybackControlsProps) => {
  const { duration, playing, speed, getTime, subscribe, toggle, seek, restart, setSpeed } = timeline;
  const [time, setTime] = useState(getTime);

  useEffect(() => {
    setTime(getTime());
    return subscribe(setTime);
  }, [getTime, subscribe]);

  return (
    <div className="playback">
      <div className="playback__row">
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
      </div>
      <div className="playback__row" role="group" aria-label="Geschwindigkeit">
        {SPEEDS.map((s) => (
          <button
            key={s}
            type="button"
            className="playback__button playback__speed"
            onClick={() => setSpeed(s)}
            aria-pressed={s === speed}
          >
            {formatSpeed(s)}
          </button>
        ))}
      </div>
    </div>
  );
};
