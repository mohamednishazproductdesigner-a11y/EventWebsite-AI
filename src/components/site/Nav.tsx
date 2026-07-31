import { EVENT } from "@/lib/event-data";
import { BookButton } from "../booking/BookButton";

export function Nav() {
  const links = [
    ["Program", "#tracks"],
    ["Speakers", "#speakers"],
    ["Schedule", "#schedule"],
    ["Tickets", "#tickets"],
  ];
  return (
    <header className="sticky top-0 z-40 border-b border-line/60 glass">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
        <a href="#top" className="flex items-center gap-2">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-violet to-cyan text-sm font-black text-ink">
            N
          </span>
          <span className="font-semibold tracking-tight">{EVENT.name}</span>
        </a>
        <div className="hidden items-center gap-7 text-sm text-muted md:flex">
          {links.map(([label, href]) => (
            <a key={href} href={href} className="hover:text-fg">
              {label}
            </a>
          ))}
        </div>
        <BookButton className="btn-primary rounded-xl px-4 py-2 text-sm">
          Book with AI
        </BookButton>
      </nav>
    </header>
  );
}
