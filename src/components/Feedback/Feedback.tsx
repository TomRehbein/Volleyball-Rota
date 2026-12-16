import { useState, type FormEvent } from "react";

interface Props {
  context: string;
  link: string;
}

type Status = "idle" | "sending" | "sent" | "error";

export function Feedback({ context, link }: Props) {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  const send = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setStatus("sending");
    try {
      const response = await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: form.get("message"), website: form.get("website"), context, link }),
      });
      if (response.ok) return setStatus("sent");
      const body = (await response.json().catch(() => ({}))) as { error?: string };
      setError(body.error ?? "Senden hat nicht geklappt.");
    } catch {
      setError("Keine Verbindung. Versuch es später nochmal.");
    }
    setStatus("error");
  };

  if (status === "sent") return <p role="status">Danke! Dein Feedback ist angekommen.</p>;

  return (
    <form className="tools-body" onSubmit={send}>
      <label htmlFor="feedback-message">Was fällt dir auf? Was fehlt dir?</label>
      <textarea id="feedback-message" name="message" rows={6} required minLength={3} maxLength={2000} />
      <input className="visually-hidden" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <p>Szene: {context}</p>
      <p>Wird als öffentliches GitHub-Issue gespeichert. Bitte keine persönlichen Daten angeben.</p>
      <div className="tools-row">
        <button type="submit" disabled={status === "sending"}>{status === "sending" ? "Sendet…" : "Senden"}</button>
      </div>
      {status === "error" && <p role="alert">{error}</p>}
    </form>
  );
}
