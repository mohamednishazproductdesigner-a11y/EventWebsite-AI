import { SPEAKERS, trackById } from "@/lib/event-data";
import { SectionHeading } from "./Tracks";

export function Speakers() {
  return (
    <section id="speakers" className="mx-auto max-w-6xl px-5 py-20">
      <SectionHeading
        eyebrow="Speakers"
        title="Learn from the people building it."
        subtitle="A selection of the 140 scientists, founders and engineers on stage this year."
      />
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {SPEAKERS.map((s) => {
          const tr = trackById(s.track);
          return (
            <div key={s.id} className="glass card-hover rounded-2xl p-5">
              <div className="mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-violet/30 to-cyan/30 text-lg font-bold">
                {s.initials}
              </div>
              <h3 className="font-semibold leading-tight">{s.name}</h3>
              <p className="text-sm text-muted">{s.role}</p>
              <p className="text-sm text-muted">{s.org}</p>
              <span className="mt-3 inline-flex rounded-full border border-line px-2.5 py-1 text-[11px] text-violet-2">
                {tr?.name}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
