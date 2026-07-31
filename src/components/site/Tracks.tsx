import { TRACKS } from "@/lib/event-data";

const ACCENT: Record<string, string> = {
  violet: "text-violet-2 border-violet/40",
  cyan: "text-cyan border-cyan/40",
  emerald: "text-emerald border-emerald/40",
  amber: "text-amber border-amber/40",
  rose: "text-rose border-rose/40",
};

export function Tracks() {
  return (
    <section id="tracks" className="mx-auto max-w-6xl px-5 py-20">
      <SectionHeading
        eyebrow="Program"
        title="Five tracks. One frontier."
        subtitle="120+ sessions, hands-on labs and keynotes across the technologies shaping the next decade."
      />
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {TRACKS.map((t) => (
          <div key={t.id} className="glass card-hover rounded-2xl p-6">
            <div
              className={`mb-4 grid h-11 w-11 place-items-center rounded-xl border bg-panel text-lg ${
                ACCENT[t.color] ?? ""
              }`}
            >
              {t.icon}
            </div>
            <h3 className="text-lg font-semibold">{t.name}</h3>
            <p className="mt-2 text-sm text-muted">{t.blurb}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="max-w-2xl">
      <p className="text-xs font-medium uppercase tracking-widest text-violet-2">
        {eyebrow}
      </p>
      <h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
        {title}
      </h2>
      {subtitle && <p className="mt-3 text-muted">{subtitle}</p>}
    </div>
  );
}
