import type { ViewOption, ViewOptions } from "../../pages/SystemPage/useViewOptions";
import "./ViewToggles.css";

interface ViewTogglesProps {
  hasReception: boolean;
  options: ViewOptions;
  onToggle: (option: ViewOption) => void;
}

const TOGGLES: readonly { option: ViewOption; label: string; hint: string }[] = [
  { option: "paths", label: "Laufwege", hint: "Kommende Laufwege mit Pfeil" },
  { option: "zones", label: "Zonen", hint: "Die sechs Positionen als Raster" },
  { option: "responsibilities", label: "Verantwortungsbereiche", hint: "Wer nimmt wo an? Ungefähre Aufteilung bis zum Annahmekontakt" },
  { option: "overlap", label: "Überlappung", hint: "Rotationsordnung beim Aufschlag prüfen" },
  { option: "learn", label: "Lernmodus", hint: "Hält an jedem Ballkontakt an, Zeitlupe davor" },
];

export const ViewToggles = ({ options, onToggle, hasReception }: ViewTogglesProps) => (
  <ul className="view-toggles" aria-label="Ansicht">
    {TOGGLES.filter(({ option }) => option !== "responsibilities" || hasReception).map(({ option, label, hint }) => (
      <li key={option}>
        <button
          type="button"
          className="view-toggles__chip"
          aria-pressed={options[option]}
          title={hint}
          onClick={() => onToggle(option)}
        >
          {label}
        </button>
      </li>
    ))}
  </ul>
);
