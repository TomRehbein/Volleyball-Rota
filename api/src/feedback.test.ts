import { describe, expect, it, vi } from "vitest";
import { createIssue, MAX_MESSAGE, parseFeedback } from "./feedback";

const ORIGIN = "https://rota.example";
const valid = { message: "Bitte Block gegen Mitte ergänzen", context: "5-1 · S auf 1", link: `${ORIGIN}/5-1-libero/s-auf-1-receive` };

describe("parseFeedback", () => {
  it("builds an issue with scene and link", () => {
    const parsed = parseFeedback(valid, ORIGIN);
    expect(parsed).toEqual({
      issue: {
        title: "Feedback: Bitte Block gegen Mitte ergänzen",
        body: `Bitte Block gegen Mitte ergänzen\n\n---\nSzene: 5-1 · S auf 1\nLink: ${valid.link}\nGesendet über das Feedback-Formular der App.`,
      },
    });
  });

  it("drops honeypot posts silently", () => {
    expect(parseFeedback({ ...valid, website: "spam.example" }, ORIGIN)).toEqual({ spam: true });
  });

  it("rejects missing, too short and too long messages", () => {
    for (const input of [null, "text", {}, { message: 42 }, { message: "  ok " }, { message: "x".repeat(MAX_MESSAGE + 1) }]) {
      expect(parseFeedback(input, ORIGIN)).toHaveProperty("error");
    }
  });

  it("keeps links only from the sending origin", () => {
    const body = (link: string, origin: string | null = ORIGIN) => {
      const parsed = parseFeedback({ ...valid, link }, origin);
      return "issue" in parsed ? parsed.issue.body : "";
    };
    expect(body("https://evil.example/x")).not.toContain("Link:");
    expect(body("javascript:alert(1)")).not.toContain("Link:");
    expect(body(valid.link, null)).not.toContain("Link:");
  });

  it("neutralises mentions and shortens long titles", () => {
    const parsed = parseFeedback({ message: `@octocat schau mal ${"a".repeat(80)}`, context: "x\n@team" }, ORIGIN);
    if (!("issue" in parsed)) throw new Error("expected issue");
    expect(parsed.issue.body).not.toMatch(/@[\w-]/);
    expect(parsed.issue.title).not.toMatch(/@[\w-]/);
    expect(parsed.issue.title.endsWith("…")).toBe(true);
    expect(parsed.issue.body).toContain("Szene: x @​team");
  });
});

describe("createIssue", () => {
  it("posts to the repo and returns the issue number", async () => {
    const fetchFn = vi.fn(async () => Response.json({ number: 7 }, { status: 201 }));
    await expect(createIssue({ title: "t", body: "b" }, "secret", fetchFn)).resolves.toBe(7);
    const [url, init] = fetchFn.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toBe("https://api.github.com/repos/TomRehbein/Volleyball-Rota/issues");
    expect((init.headers as Record<string, string>).Authorization).toBe("Bearer secret");
  });

  it("throws on GitHub errors", async () => {
    const fetchFn = vi.fn(async () => new Response("Bad credentials", { status: 401 }));
    await expect(createIssue({ title: "t", body: "b" }, "x", fetchFn)).rejects.toThrow("GitHub 401");
  });
});
