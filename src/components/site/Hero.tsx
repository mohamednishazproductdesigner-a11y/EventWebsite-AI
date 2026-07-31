import { EVENT } from "@/lib/event-data";
import { BookButton } from "../booking/BookButton";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="grid-texture absolute inset-0 -z-10" aria-hidden />
      <div className="mx-auto max-w-6xl px-5 pb-16 pt-20 sm:pt-28">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <span className="chip mb-6 inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald" />
            {EVENT.edition} · {EVENT.shortDates} · {EVENT.venue}
          </span>

          <h1 className="text-balance text-4xl font-semibold leading-[1.05] tracking-tight sm:text-6xl">
            <span className="gradient-text">TechNova 2026</span>
            <br />
            {EVENT.tagline}
          </h1>

          <p className="mt-5 max-w-xl text-pretty text-base text-muted sm:text-lg">
            Skip the endless ticket pages. Meet{" "}
            <span className="font-medium text-fg">NOVA</span> — an AI concierge that
            recommends your pass, builds your agenda, and books you in one
            conversation.
          </p>

          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row">
            <BookButton className="btn-primary rounded-xl px-6 py-3.5 text-sm sm:text-base">
              ✨ Book with AI in 60 seconds
            </BookButton>
            <a
              href="#tickets"
              className="rounded-xl border border-line px-6 py-3.5 text-sm text-muted hover:text-fg sm:text-base"
            >
              Browse tickets
            </a>
          </div>
        </div>

        <div className="mx-auto mt-16 grid max-w-3xl grid-cols-2 gap-3 sm:grid-cols-4">
          {EVENT.heroStats.map((s) => (
            <div
              key={s.label}
              className="glass card-hover rounded-2xl px-4 py-5 text-center"
            >
              <p className="text-2xl font-bold sm:text-3xl">{s.value}</p>
              <p className="mt-1 text-xs uppercase tracking-wider text-muted">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
