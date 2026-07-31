import { EXHIBITORS } from "@/lib/event-data";

export function Marquee() {
  const row = [...EXHIBITORS, ...EXHIBITORS];
  return (
    <section className="border-y border-line/60 py-8">
      <p className="mb-6 text-center text-xs uppercase tracking-widest text-muted">
        90 exhibitors on the expo floor
      </p>
      <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_12%,#000_88%,transparent)]">
        <div className="flex w-max animate-[shimmer_40s_linear_infinite] gap-3" style={{ animation: "marquee 38s linear infinite" }}>
          {row.map((name, i) => (
            <span
              key={i}
              className="whitespace-nowrap rounded-xl border border-line bg-panel px-5 py-2.5 text-sm text-muted"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
      <style>{`@keyframes marquee { from { transform: translateX(0);} to { transform: translateX(-50%);} }`}</style>
    </section>
  );
}
