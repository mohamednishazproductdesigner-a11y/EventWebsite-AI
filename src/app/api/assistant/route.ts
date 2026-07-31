import { NextResponse } from "next/server";
import { generateObject } from "ai";
import {
  AssistantResponseSchema,
  buildSystemPrompt,
  mockAssistant,
  type ChatMessage,
} from "@/lib/assistant";

export const maxDuration = 30;

// Model is served through the Vercel AI Gateway using a plain "provider/model"
// string. Override with ASSISTANT_MODEL. A key (AI_GATEWAY_API_KEY) or Vercel
// OIDC must be present for the real model; otherwise we fall back to the mock.
const MODEL = process.env.ASSISTANT_MODEL || "anthropic/claude-haiku-4-5";

function hasGatewayCredentials() {
  return Boolean(process.env.AI_GATEWAY_API_KEY || process.env.VERCEL_OIDC_TOKEN);
}

export async function POST(req: Request) {
  let messages: ChatMessage[] = [];
  try {
    const body = await req.json();
    messages = Array.isArray(body?.messages) ? body.messages : [];
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  // No credentials configured -> deterministic mock so the demo always works.
  if (!hasGatewayCredentials()) {
    return NextResponse.json({ ...mockAssistant(messages), source: "mock" });
  }

  try {
    const { object } = await generateObject({
      model: MODEL,
      schema: AssistantResponseSchema,
      system: buildSystemPrompt(),
      messages: messages.map((m) => ({ role: m.role, content: m.content })),
      temperature: 0.6,
    });
    return NextResponse.json({ ...object, source: "ai" });
  } catch (err) {
    console.error("Assistant model error, using fallback:", err);
    // Any model/gateway failure degrades gracefully to the mock engine.
    return NextResponse.json({ ...mockAssistant(messages), source: "fallback" });
  }
}
