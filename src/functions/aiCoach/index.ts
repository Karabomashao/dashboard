import { app, HttpRequest, HttpResponseInit, InvocationContext } from "@azure/functions";

export async function aiCoach(
  req: HttpRequest,
  context: InvocationContext
): Promise<HttpResponseInit> {

  const bodyUnknown = await req.json().catch(() => undefined);

  const userQuestion =
    bodyUnknown &&
    typeof bodyUnknown === "object" &&
    "userQuestion" in bodyUnknown &&
    typeof (bodyUnknown as any).userQuestion === "string"
      ? (bodyUnknown as any).userQuestion.trim()
      : "";

  if (!userQuestion) {
    return {
      status: 400,
      jsonBody: { error: "userQuestion is required and must be a string" }
    };
  }

  return {
    status: 200,
    jsonBody: {
      summary: "AI Coach placeholder response",
      priorities: [],
      actions: [],
      risk_flags: []
    }
  };
}

app.http("aiCoach", {
  methods: ["POST"],
  authLevel: "anonymous",
  route: "ai/coach",
  handler: aiCoach
});
