export const MAX_MESSAGE = 2000;
const MIN_MESSAGE = 3;
const MAX_CONTEXT = 120;
const REPO = "TomRehbein/Volleyball-Rota";

export interface Issue {
  title: string;
  body: string;
}

/** Result of reading the request body: an issue to create, a silently dropped bot post, or a reason to reject. */
export type Parsed = { issue: Issue } | { spam: true } | { error: string };

const text = (value: unknown): string => (typeof value === "string" ? value.trim() : "");

/** Insert a zero-width space after "@" so the public issue cannot ping GitHub users. */
const noMentions = (value: string): string => value.replace(/@(?=[\w-])/g, "@​");

const oneLine = (value: string, max: number): string => noMentions(value.replace(/\s+/g, " ")).slice(0, max);

/** Accept the scene link only when it points back to the page that sent the form. */
const sameOrigin = (link: string, origin: string | null): string | undefined => {
  if (!origin) return undefined;
  try {
    const url = new URL(link);
    return url.origin === origin && /^https?:$/.test(url.protocol) ? url.href : undefined;
  } catch {
    return undefined;
  }
};

export const parseFeedback = (input: unknown, origin: string | null): Parsed => {
  const data = typeof input === "object" && input !== null ? (input as Record<string, unknown>) : {};
  if (text(data.website)) return { spam: true };

  const message = text(data.message);
  if (message.length < MIN_MESSAGE || message.length > MAX_MESSAGE) {
    return { error: `Die Nachricht muss ${MIN_MESSAGE} bis ${MAX_MESSAGE} Zeichen lang sein.` };
  }

  const context = oneLine(text(data.context), MAX_CONTEXT);
  const link = sameOrigin(text(data.link), origin);
  const footer = [context && `Szene: ${context}`, link && `Link: ${link}`, "Gesendet über das Feedback-Formular der App."];
  return {
    issue: {
      title: `Feedback: ${oneLine(message, 60)}${message.length > 60 ? "…" : ""}`,
      body: `${noMentions(message)}\n\n---\n${footer.filter(Boolean).join("\n")}`,
    },
  };
};

/** Create the issue and return its number. Throws on any GitHub error so the caller can answer with 502. */
export const createIssue = async (issue: Issue, token: string, fetchFn: typeof fetch = fetch): Promise<number> => {
  const response = await fetchFn(`https://api.github.com/repos/${REPO}/issues`, {
    method: "POST",
    headers: {
      Accept: "application/vnd.github+json",
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      "User-Agent": "volleyball-rota-feedback",
      "X-GitHub-Api-Version": "2022-11-28",
    },
    body: JSON.stringify(issue),
  });
  if (!response.ok) throw new Error(`GitHub ${response.status}: ${await response.text()}`);
  const { number } = (await response.json()) as { number: number };
  return number;
};
