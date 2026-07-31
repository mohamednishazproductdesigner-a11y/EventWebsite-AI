import { z } from "zod";
import { TICKETS, SESSIONS, TRACKS } from "./event-data";

// ---- Shared conversation types (client <-> server) ----

export type ChatRole = "user" | "assistant";
export type ChatMessage = { role: ChatRole; content: string };

export const STAGES = [
  "discovery",
  "recommendation",
  "agenda",
  "checkout",
  "confirmed",
] as const;
export type Stage = (typeof STAGES)[number];

// The structured result every assistant turn produces. The UI reacts to it:
// recommendedTicketId -> highlights a plan, suggestedSessionIds -> builds an
// agenda, quickReplies -> render as tappable chips.
export const AssistantResponseSchema = z.object({
  reply: z.string().describe("Warm, concise assistant message (1-3 sentences)."),
  stage: z.enum(STAGES),
  recommendedTicketId: z
    .string()
    .nullable()
    .describe("id of the single best ticket, or null."),
  suggestedSessionIds: z
    .array(z.string())
    .max(6)
    .describe("session ids to add to the personalized agenda."),
  quickReplies: z
    .array(z.string())
    .max(4)
    .describe("Short suggested replies the user can tap."),
});

export type AssistantResponse = z.infer<typeof AssistantResponseSchema>;

// ---- System prompt for the real model ----

export function buildSystemPrompt(): string {
  const ticketLines = TICKETS.map(
    (t) => `- ${t.id}: ${t.name} $${t.price} (${t.cadence}) — ${t.best_for}`,
  ).join("\n");
  const sessionLines = SESSIONS.map(
    (s) => `- ${s.id}: "${s.title}" [track:${s.track}, day:${s.day}, ${s.level}] tags:${s.tags.join(",")}`,
  ).join("\n");
  const trackLines = TRACKS.map((t) => `- ${t.id}: ${t.name}`).join("\n");

  return `You are NOVA, the AI booking concierge for TechNova 2026, a global AI & emerging-tech summit (Nov 12–14, 2026, San Francisco).

Your job is to run an END-TO-END booking: understand the attendee, recommend ONE ticket, build a personalized agenda from real sessions, and guide them to checkout. Be warm, sharp, and brief — never more than 3 sentences.

TICKETS:
${ticketLines}

TRACKS:
${trackLines}

SESSIONS (use these ids only for suggestedSessionIds):
${sessionLines}

RULES:
- Move the conversation forward one clear step at a time. Ask at most one question per turn.
- Set stage to: "discovery" while learning goals; "recommendation" once you name a ticket; "agenda" once you suggest sessions; "checkout" when they're ready to book; "confirmed" only after they explicitly confirm.
- Only set recommendedTicketId when you are actually recommending. Pick "pro" for most individuals, "vip" for leaders/execs, "expo" for budget/curious, "team" for 5+ people.
- suggestedSessionIds must be real ids from the list and match their stated interests. Suggest 3-5 once you know their focus.
- quickReplies are 2-4 short tappable options that anticipate their next move.
- Never invent tickets, sessions, or prices.`;
}

// ---- Deterministic fallback "engine" ----
// Runs when no AI Gateway key is configured so the prototype always works.
// It is intentionally simple keyword matching — good enough to demo the flow.

function lastUser(messages: ChatMessage[]): string {
  for (let i = messages.length - 1; i >= 0; i--) {
    if (messages[i].role === "user") return messages[i].content.toLowerCase();
  }
  return "";
}

function allUserText(messages: ChatMessage[]): string {
  return messages
    .filter((m) => m.role === "user")
    .map((m) => m.content.toLowerCase())
    .join(" ");
}

function detectInterests(text: string): string[] {
  const map: Record<string, string[]> = {
    ai: ["ai", "agent", "llm", "rag", "ml", "model", "gpt", "retrieval"],
    infra: ["infra", "cloud", "devops", "platform", "edge", "observability", "backend"],
    security: ["security", "safety", "red team", "trust", "identity", "zero trust"],
    product: ["product", "design", "ux", "pm", "growth", "manager"],
    hardware: ["robot", "hardware", "chip", "device", "humanoid", "sensor"],
  };
  const hits = new Set<string>();
  for (const [track, kws] of Object.entries(map)) {
    if (kws.some((k) => text.includes(k))) hits.add(track);
  }
  return [...hits];
}

function pickTicket(text: string): string {
  if (/(team|group|colleagues|\b[5-9]\b|\bpeople\b|seats)/.test(text)) return "team";
  if (/(vip|exec|ceo|cto|vp|leader|founder|director|head of)/.test(text)) return "vip";
  if (/(free|cheap|budget|student|curious|just looking|expo only)/.test(text)) return "expo";
  return "pro";
}

export function mockAssistant(messages: ChatMessage[]): AssistantResponse {
  const turnCount = messages.filter((m) => m.role === "user").length;
  const text = lastUser(messages);
  const history = allUserText(messages);
  const interests = detectInterests(history);

  const wantsBook =
    /(book|buy|checkout|confirm|register|reserve|proceed|get.*ticket|purchase)/.test(text);
  const confirms = /(confirm|yes.*book|complete|place.*order|do it|let'?s go)/.test(text);

  // First turn — greet + discovery.
  if (turnCount <= 1 && !wantsBook && interests.length === 0) {
    return {
      reply:
        "Hi, I'm NOVA — your AI booking concierge for TechNova 2026. Tell me what you're into and who's coming, and I'll pick your ticket and build your agenda. What brings you to the summit?",
      stage: "discovery",
      recommendedTicketId: null,
      suggestedSessionIds: [],
      quickReplies: [
        "I build with AI & agents",
        "I lead an engineering team",
        "Just exploring on a budget",
        "Booking for 6 teammates",
      ],
    };
  }

  const ticketId = pickTicket(history);
  const focusTracks = interests.length ? interests : ["ai"];
  const suggested = SESSIONS.filter((s) => focusTracks.includes(s.track))
    .slice(0, 5)
    .map((s) => s.id);

  if (confirms) {
    return {
      reply:
        "Locked in — your booking is confirmed and your personalized agenda is saved to your badge. See you in San Francisco! 🎟️",
      stage: "confirmed",
      recommendedTicketId: ticketId,
      suggestedSessionIds: suggested,
      quickReplies: ["Add it to my calendar", "Invite a colleague"],
    };
  }

  if (wantsBook) {
    const t = TICKETS.find((x) => x.id === ticketId)!;
    return {
      reply: `Great — the ${t.name} ($${t.price} ${t.cadence}) is the right fit. I've dropped it in your cart with a tailored agenda. Ready to confirm?`,
      stage: "checkout",
      recommendedTicketId: ticketId,
      suggestedSessionIds: suggested,
      quickReplies: ["Confirm my booking", "Show me the agenda first", "Compare with VIP"],
    };
  }

  const t = TICKETS.find((x) => x.id === ticketId)!;
  const trackNames = focusTracks
    .map((id) => TRACKS.find((x) => x.id === id)?.name)
    .filter(Boolean)
    .join(" & ");
  return {
    reply: `Based on your focus on ${trackNames}, I'd go with the ${t.name} ($${t.price}). I've hand-picked ${suggested.length} sessions for you below — want me to add it to your cart?`,
    stage: "agenda",
    recommendedTicketId: ticketId,
    suggestedSessionIds: suggested,
    quickReplies: ["Add to cart", "Build my agenda", "What's in VIP?", "I'm on a budget"],
  };
}
