import { SESSIONS, speakerById, trackById } from "@/lib/event-data";
import { SectionHeading } from "./Tracks";
import { BookButton } from "../booking/BookButton";

const ACCENT: Record<string, string> = {
  violet: "bg-violet",
  cyan: "bg-cyan",
  emerald: "bg-emerald",
  amber: "bg-amber",
  rose: "bg-rose",
};

export function Schedule() {
  const days = [1, 2, 3] as const;
  return (
    <section id="schedule" className="border-y border-line/60 bg-ink-2/50">
      <div className="mx-auto max-w-6xl px-5 py-20">
        <SectionHeading
          eyebrow="Schedule"
          title="Three days, fully programmed."
          subtitle="Here's a taste. NOVA assembles a personalized version of this for you at booking."
        />
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {days.map((day) => (
            <div key={day} className="glass rounded-2xl p-5">
              <div className="mb-4 flex items-baseline justify-between">
                <h3 className="text-lg font-semibold">Day {day}</h3>
                <span className="text-xs text-muted">Nov {11 + day}</span>
              </div>
              <div className="space-y-3">
                {SESSIONS.filter((s) => s.day === day).map((s) => {
                  const tr = trackById(s.track);
                  const sp = speakerById(s.speaker);
                  return (
                    <div key={s.id} className="border-l-2 border-line pl-3">
                      <div className="flex items-center gap-2">
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${ACCENT[tr?.color ?? ""] ?? "bg-fg"}`}
                        />
                        <span className="text-xs text-muted">
                          {s.time} · {tr?.name}
                        </span>
                      </div>
                      <p className="mt-0.5 text-sm font-medium leading-snug">{s.title}</p>
                      <p className="text-xs text-muted">{sp?.name}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
        <div className="mt-8 text-center">
          <BookButton className="btn-primary rounded-xl px-6 py-3 text-sm">
            Let NOVA build my agenda →
          </BookButton>
        </div>
      </div>
    </section>
  );
}
