import { EVENT } from "@/lib/event-data";
import { BookButton } from "../booking/BookButton";

export function Footer() {
  return (
    <footer className="border-t border-line/60">
      <div className="mx-auto max-w-6xl px-5 py-16">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2">
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-violet to-cyan text-sm font-black text-ink">
                N
              </span>
              <span className="font-semibold">{EVENT.name}</span>
            </div>
            <p className="mt-3 max-w-xs text-sm text-muted">
              {EVENT.tagline}. {EVENT.dates} · {EVENT.venue}. {EVENT.format}.
            </p>
            <BookButton className="btn-primary mt-5 rounded-xl px-5 py-2.5 text-sm">
              Book with AI
            </BookButton>
          </div>
          <FooterCol
            title="Event"
            links={["Program", "Speakers", "Schedule", "Exhibitors"]}
          />
          <FooterCol
            title="Attend"
            links={["Tickets", "Group booking", "Visa letters", "Venue & travel"]}
          />
        </div>
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-line pt-6 text-xs text-muted sm:flex-row">
          <p>© 2026 {EVENT.name}. A concept prototype — not a real event.</p>
          <p>Built with Next.js · AI SDK · Vercel AI Gateway</p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: string[] }) {
  return (
    <div>
      <p className="text-sm font-semibold">{title}</p>
      <ul className="mt-3 space-y-2 text-sm text-muted">
        {links.map((l) => (
          <li key={l}>
            <a href="#" className="hover:text-fg">
              {l}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
