import { SectionHeading } from "./Tracks";
import { BookButton } from "../booking/BookButton";

const FEATURES = [
  {
    icon: "🎫",
    title: "Conversational booking",
    body: "Describe your goals in plain language. NOVA picks the right pass, sizes group seats, and drops it in your cart — no pricing tables to decode.",
    tag: "Live in the concierge",
  },
  {
    icon: "🗓️",
    title: "AI Agenda Builder",
    body: "Tell NOVA your focus areas and it hand-picks sessions across all five tracks, resolving time clashes into one clean 3-day plan.",
    tag: "Live in the concierge",
  },
  {
    icon: "🤝",
    title: "Networking Matchmaker",
    body: "Post-booking, our matcher pairs you with attendees, speakers and startups by goals and stack — pre-scheduled 1:1s before you land.",
    tag: "Included with Pro & VIP",
  },
  {
    icon: "💬",
    title: "Ask-anything event copilot",
    body: "Venue, dietary options, visa letters, session levels — the same assistant answers logistics 24/7 so your inbox stays empty.",
    tag: "For every attendee",
  },
  {
    icon: "💸",
    title: "Smart group & upgrade nudges",
    body: "Booking for a team? NOVA flags when the per-seat Team pass beats individual Pro tickets and suggests the cheaper path automatically.",
    tag: "Saves money",
  },
  {
    icon: "📅",
    title: "One-tap calendar & recap",
    body: "Confirmed sessions sync to your calendar; after the event, an AI recap summarizes the talks you saved and the ones you missed.",
    tag: "Before & after",
  },
];

export function AIFeatures() {
  return (
    <section className="relative border-y border-line/60 bg-ink-2/50">
      <div className="mx-auto max-w-6xl px-5 py-20">
        <SectionHeading
          eyebrow="End-to-end AI"
          title="AI runs the whole journey — not just a chatbot bolted on."
          subtitle="From the first question to the post-event recap, one intelligent layer removes the friction of attending a major tech summit."
        />
        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f) => (
            <div key={f.title} className="glass card-hover flex flex-col rounded-2xl p-6">
              <div className="text-2xl">{f.icon}</div>
              <h3 className="mt-3 text-lg font-semibold">{f.title}</h3>
              <p className="mt-2 flex-1 text-sm text-muted">{f.body}</p>
              <span className="mt-4 inline-flex w-fit rounded-full border border-line px-2.5 py-1 text-[11px] text-violet-2">
                {f.tag}
              </span>
            </div>
          ))}
        </div>
        <div className="mt-10 flex flex-col items-center gap-3 rounded-2xl border border-violet/30 bg-gradient-to-r from-violet/10 to-cyan/10 p-6 text-center sm:flex-row sm:justify-between sm:text-left">
          <p className="text-lg font-medium">
            Ready to see it? Book your pass by chatting with NOVA.
          </p>
          <BookButton className="btn-primary shrink-0 rounded-xl px-6 py-3 text-sm">
            Start the AI booking →
          </BookButton>
        </div>
      </div>
    </section>
  );
}
