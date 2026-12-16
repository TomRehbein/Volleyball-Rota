import { app, type HttpRequest, type HttpResponseInit, type InvocationContext } from "@azure/functions";
import { createIssue, parseFeedback } from "../feedback.js";

export async function feedback(request: HttpRequest, context: InvocationContext): Promise<HttpResponseInit> {
  const token = process.env.FEEDBACK_GITHUB_TOKEN;
  if (!token) {
    context.error("FEEDBACK_GITHUB_TOKEN is not set");
    return { status: 503, jsonBody: { error: "Feedback ist gerade nicht eingerichtet." } };
  }

  let input: unknown;
  try {
    input = await request.json();
  } catch {
    return { status: 400, jsonBody: { error: "Ungültige Anfrage." } };
  }

  const parsed = parseFeedback(input, request.headers.get("origin"));
  if ("spam" in parsed) return { status: 202 };
  if ("error" in parsed) return { status: 400, jsonBody: { error: parsed.error } };

  try {
    const number = await createIssue(parsed.issue, token);
    return { status: 201, jsonBody: { number } };
  } catch (error) {
    context.error(error);
    return { status: 502, jsonBody: { error: "GitHub hat das Feedback nicht angenommen." } };
  }
}

app.http("feedback", { methods: ["POST"], authLevel: "anonymous", handler: feedback });
