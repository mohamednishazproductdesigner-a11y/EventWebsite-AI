import { TICKETS } from "@/lib/event-data";
import { SectionHeading } from "./Tracks";
import { BookButton } from "../booking/BookButton";

export function Tickets() {
  return (
    <section id="tickets" className="mx-auto max-w-6xl px-5 py-20">
      <SectionHeading
        eyebrow="Tickets"
        title="Pick a pass — or let NOVA pick for you."
        subtitle="Not sure which is right? Chat with the AI concierge and it recommends the best fit in seconds."
      />
      <div className="mt-10 grid gap-4 lg:grid-cols-4">
        {TICKETS.map((t) => (
          <div
            key={t.id}
            className={`relative flex flex-col rounded-2xl border p-6 ${
              t.highlight
                ? "border-violet/60 bg-gradient-to-b from-violet/10 to-transparent shadow-[0_24px_60px_-30px_rgba(124,92,255,0.7)]"
                : "border-line glass"
            }`}
          >
            {t.highlight && (
              <span className="absolute -top-3 left-6 rounded-full bg-gradient-to-r from-violet to-cyan px-3 py-1 text-[11px] font-semibold text-ink">
                Most popular
              </span>
            )}
            <h3 className="text-lg font-semibold">{t.name}</h3>
            <div className="mt-2 flex items-baseline gap-1">
              <span className="text-3xl font-bold">${t.price}</span>
              <span className="text-xs text-muted">{t.cadence}</span>
            </div>
            <p className="mt-2 text-sm text-muted">{t.best_for}</p>
            <ul className="mt-5 flex-1 space-y-2 text-sm">
              {t.perks.map((perk) => (
                <li key={perk} className="flex gap-2">
                  <span className="mt-0.5 text-cyan">✓</span>
                  <span className="text-muted">{perk}</span>
                </li>
              ))}
            </ul>
            <BookButton
              ticketId={t.id}
              className={`mt-6 rounded-xl px-4 py-2.5 text-sm font-semibold ${
                t.highlight
                  ? "btn-primary"
                  : "border border-line text-fg hover:border-violet"
              }`}
            >
              Book with AI
            </BookButton>
          </div>
        ))}
      </div>
      <p className="mt-6 text-center text-xs text-muted">
        Prototype — payments are simulated. Prices shown for demonstration only.
      </p>
    </section>
  );
}
