"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import {
  TICKETS,
  SESSIONS,
  ticketById,
  sessionById,
  speakerById,
  trackById,
} from "@/lib/event-data";
import type { AssistantResponse, Stage } from "@/lib/assistant";

type Msg = {
  role: "user" | "assistant";
  content: string;
  ticket?: string | null;
  sessions?: string[];
  quickReplies?: string[];
};

type Ctx = {
  open: (preselectTicketId?: string) => void;
};
const BookingCtx = createContext<Ctx | null>(null);

export function useBooking() {
  const c = useContext(BookingCtx);
  if (!c) throw new Error("useBooking must be used inside BookingProvider");
  return c;
}

const GREETING: Msg = {
  role: "assistant",
  content:
    "Hi, I'm NOVA — your AI booking concierge for TechNova 2026. Tell me what you're into and who's coming, and I'll recommend your pass and build a personalized agenda. What brings you to the summit? ✨",
  quickReplies: [
    "I build with AI & agents",
    "I lead an engineering team",
    "Just exploring on a budget",
    "Booking for 6 teammates",
  ],
};

function makeRef() {
  const s = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let out = "";
  for (let i = 0; i < 6; i++) out += s[Math.floor(Math.random() * s.length)];
  return `TN26-${out}`;
}

export function BookingProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([GREETING]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [stage, setStage] = useState<Stage>("discovery");
  const [source, setSource] = useState<string>("mock");

  // Booking state (the "cart").
  const [cartTicket, setCartTicket] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [agenda, setAgenda] = useState<string[]>([]);
  const [checkout, setCheckout] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", company: "" });
  const [bookingRef, setBookingRef] = useState<string | null>(null);

  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 9e9, behavior: "smooth" });
  }, [messages, loading]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const open = useCallback((preselectTicketId?: string) => {
    if (preselectTicketId) setCartTicket(preselectTicketId);
    setIsOpen(true);
  }, []);

  const applyResponse = useCallback((r: AssistantResponse & { source?: string }) => {
    setStage(r.stage);
    if (r.source) setSource(r.source);
    setMessages((prev) => [
      ...prev,
      {
        role: "assistant",
        content: r.reply,
        ticket: r.recommendedTicketId,
        sessions: r.suggestedSessionIds,
        quickReplies: r.quickReplies,
      },
    ]);
    if (r.stage === "confirmed") setBookingRef((ref) => ref ?? makeRef());
  }, []);

  const send = useCallback(
    async (text: string) => {
      const clean = text.trim();
      if (!clean || loading) return;
      const nextMsgs: Msg[] = [...messages, { role: "user", content: clean }];
      setMessages(nextMsgs);
      setInput("");
      setLoading(true);
      try {
        const res = await fetch("/api/assistant", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            messages: nextMsgs.map((m) => ({ role: m.role, content: m.content })),
          }),
        });
        const data = (await res.json()) as AssistantResponse & { source?: string };
        applyResponse(data);
      } catch {
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content:
              "I lost the connection for a second — mind trying that again?",
          },
        ]);
      } finally {
        setLoading(false);
      }
    },
    [messages, loading, applyResponse],
  );

  const addSession = useCallback((id: string) => {
    setAgenda((prev) => (prev.includes(id) ? prev : [...prev, id]));
  }, []);
  const toggleSession = useCallback((id: string) => {
    setAgenda((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  }, []);

  const ctx = useMemo<Ctx>(() => ({ open }), [open]);

  return (
    <BookingCtx.Provider value={ctx}>
      {children}
      {isOpen && (
        <BookingModal
          onClose={() => setIsOpen(false)}
          messages={messages}
          input={input}
          setInput={setInput}
          loading={loading}
          stage={stage}
          source={source}
          send={send}
          scrollRef={scrollRef}
          cartTicket={cartTicket}
          setCartTicket={setCartTicket}
          quantity={quantity}
          setQuantity={setQuantity}
          agenda={agenda}
          addSession={addSession}
          toggleSession={toggleSession}
          checkout={checkout}
          setCheckout={setCheckout}
          form={form}
          setForm={setForm}
          bookingRef={bookingRef}
          setBookingRef={setBookingRef}
        />
      )}
    </BookingCtx.Provider>
  );
}

/* ----------------------------- Modal ----------------------------- */

type ModalProps = {
  onClose: () => void;
  messages: Msg[];
  input: string;
  setInput: (v: string) => void;
  loading: boolean;
  stage: Stage;
  source: string;
  send: (t: string) => void;
  scrollRef: React.RefObject<HTMLDivElement | null>;
  cartTicket: string | null;
  setCartTicket: (v: string | null) => void;
  quantity: number;
  setQuantity: (n: number) => void;
  agenda: string[];
  addSession: (id: string) => void;
  toggleSession: (id: string) => void;
  checkout: boolean;
  setCheckout: (v: boolean) => void;
  form: { name: string; email: string; company: string };
  setForm: (f: { name: string; email: string; company: string }) => void;
  bookingRef: string | null;
  setBookingRef: (v: string | null) => void;
};

function BookingModal(p: ModalProps) {
  const t = ticketById(p.cartTicket);
  const unit = t?.price ?? 0;
  const isTeam = t?.id === "team";
  const qty = isTeam ? Math.max(p.quantity, 5) : p.quantity;
  const total = unit * qty;

  function confirmBooking() {
    if (!p.form.name || !p.form.email) return;
    p.setBookingRef(makeRefExternal());
  }

  return (
    <div className="fixed inset-0 z-50 flex items-stretch justify-center sm:items-center sm:p-4">
      <div
        className="absolute inset-0 bg-ink/80 backdrop-blur-sm"
        onClick={p.onClose}
        aria-hidden
      />
      <div className="relative z-10 flex h-full w-full max-w-6xl flex-col overflow-hidden rounded-none border border-line bg-ink-2 shadow-2xl sm:h-[88vh] sm:rounded-3xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
          <div className="flex items-center gap-3">
            <div className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-violet to-cyan text-sm font-bold text-ink">
              N
            </div>
            <div>
              <p className="text-sm font-semibold leading-tight">
                NOVA · AI Booking Concierge
              </p>
              <p className="flex items-center gap-1.5 text-xs text-muted">
                <span className="inline-block h-1.5 w-1.5 animate-pulse-soft rounded-full bg-emerald" />
                {p.source === "ai"
                  ? "Live AI model"
                  : "Demo intelligence (add a key for live AI)"}
              </p>
            </div>
          </div>
          <button
            onClick={p.onClose}
            className="rounded-lg border border-line px-3 py-1.5 text-sm text-muted hover:text-fg"
          >
            Close ✕
          </button>
        </div>

        <div className="grid min-h-0 flex-1 grid-cols-1 md:grid-cols-[1.4fr_1fr]">
          {/* Chat column */}
          <div className="flex min-h-0 flex-col border-b border-line md:border-b-0 md:border-r">
            <div ref={p.scrollRef} className="thin-scroll min-h-0 flex-1 space-y-4 overflow-y-auto p-5">
              {p.messages.map((m, i) => (
                <MessageBubble
                  key={i}
                  m={m}
                  onQuick={(q) => p.send(q)}
                  onAddTicket={(id) => p.setCartTicket(id)}
                  onAddSession={(id) => p.addSession(id)}
                  agenda={p.agenda}
                  cartTicket={p.cartTicket}
                />
              ))}
              {p.loading && <TypingBubble />}
            </div>

            {/* Composer */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                p.send(p.input);
              }}
              className="flex items-center gap-2 border-t border-line p-3"
            >
              <input
                value={p.input}
                onChange={(e) => p.setInput(e.target.value)}
                placeholder="Tell NOVA what you need…"
                className="min-w-0 flex-1 rounded-xl border border-line bg-panel px-4 py-3 text-sm outline-none placeholder:text-muted focus:border-violet"
              />
              <button
                type="submit"
                disabled={p.loading || !p.input.trim()}
                className="btn-primary rounded-xl px-4 py-3 text-sm disabled:opacity-40"
              >
                Send
              </button>
            </form>
          </div>

          {/* Booking panel */}
          <div className="thin-scroll min-h-0 overflow-y-auto bg-ink p-5">
            {p.bookingRef ? (
              <Confirmation
                ref_={p.bookingRef}
                ticketId={p.cartTicket}
                qty={qty}
                total={total}
                agenda={p.agenda}
                name={p.form.name}
              />
            ) : p.checkout ? (
              <CheckoutForm
                ticket={t}
                qty={qty}
                total={total}
                form={p.form}
                setForm={p.setForm}
                onBack={() => p.setCheckout(false)}
                onConfirm={confirmBooking}
              />
            ) : (
              <CartPanel
                ticket={t}
                qty={qty}
                setQty={p.setQuantity}
                isTeam={isTeam}
                unit={unit}
                total={total}
                agenda={p.agenda}
                toggleSession={p.toggleSession}
                onCheckout={() => p.setCheckout(true)}
                onPick={(id) => p.setCartTicket(id)}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function makeRefExternal() {
  const s = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let out = "";
  for (let i = 0; i < 6; i++) out += s[Math.floor(Math.random() * s.length)];
  return `TN26-${out}`;
}

/* --------------------------- Chat bubbles --------------------------- */

function MessageBubble({
  m,
  onQuick,
  onAddTicket,
  onAddSession,
  agenda,
  cartTicket,
}: {
  m: Msg;
  onQuick: (q: string) => void;
  onAddTicket: (id: string) => void;
  onAddSession: (id: string) => void;
  agenda: string[];
  cartTicket: string | null;
}) {
  if (m.role === "user") {
    return (
      <div className="flex justify-end">
        <div className="max-w-[85%] rounded-2xl rounded-br-sm bg-violet px-4 py-2.5 text-sm text-white shadow">
          {m.content}
        </div>
      </div>
    );
  }
  const rec = m.ticket ? ticketById(m.ticket) : null;
  const sessions = (m.sessions ?? []).map((id) => sessionById(id)).filter(Boolean);
  return (
    <div className="animate-rise flex flex-col gap-2.5">
      <div className="flex items-start gap-2.5">
        <div className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-violet to-cyan text-xs font-bold text-ink">
          N
        </div>
        <div className="max-w-[88%] rounded-2xl rounded-tl-sm border border-line bg-panel px-4 py-2.5 text-sm leading-relaxed">
          {m.content}
        </div>
      </div>

      {rec && (
        <div className="ml-9 rounded-2xl border border-violet/40 bg-gradient-to-br from-violet/10 to-transparent p-3.5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[11px] uppercase tracking-wide text-violet-2">
                NOVA recommends
              </p>
              <p className="font-semibold">{rec.name}</p>
              <p className="text-xs text-muted">{rec.best_for}</p>
            </div>
            <div className="text-right">
              <p className="text-lg font-bold">${rec.price}</p>
              <p className="text-[11px] text-muted">{rec.cadence}</p>
            </div>
          </div>
          <button
            onClick={() => onAddTicket(rec.id)}
            className={`mt-3 w-full rounded-xl px-3 py-2 text-sm font-semibold ${
              cartTicket === rec.id
                ? "border border-emerald/50 bg-emerald/10 text-emerald"
                : "btn-primary"
            }`}
          >
            {cartTicket === rec.id ? "✓ In your booking" : "Add to booking"}
          </button>
        </div>
      )}

      {sessions.length > 0 && (
        <div className="ml-9 space-y-1.5">
          <p className="text-[11px] uppercase tracking-wide text-cyan">
            Suggested agenda
          </p>
          {sessions.map((s) => {
            const sp = speakerById(s!.speaker);
            const inAgenda = agenda.includes(s!.id);
            return (
              <button
                key={s!.id}
                onClick={() => onAddSession(s!.id)}
                className="flex w-full items-center gap-2 rounded-xl border border-line bg-panel px-3 py-2 text-left text-xs hover:border-cyan/50"
              >
                <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full border border-cyan/50 text-cyan">
                  {inAgenda ? "✓" : "+"}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-medium text-fg">{s!.title}</span>
                  <span className="text-muted">
                    Day {s!.day} · {s!.time} · {sp?.name}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      )}

      {m.quickReplies && m.quickReplies.length > 0 && (
        <div className="ml-9 flex flex-wrap gap-2">
          {m.quickReplies.map((q) => (
            <button
              key={q}
              onClick={() => onQuick(q)}
              className="chip rounded-full px-3 py-1.5 text-xs text-muted"
            >
              {q}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function TypingBubble() {
  return (
    <div className="flex items-center gap-2.5">
      <div className="grid h-7 w-7 place-items-center rounded-lg bg-gradient-to-br from-violet to-cyan text-xs font-bold text-ink">
        N
      </div>
      <div className="flex gap-1 rounded-2xl border border-line bg-panel px-4 py-3">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="h-1.5 w-1.5 animate-pulse-soft rounded-full bg-muted"
            style={{ animationDelay: `${i * 0.2}s` }}
          />
        ))}
      </div>
    </div>
  );
}

/* --------------------------- Booking panel --------------------------- */

function CartPanel({
  ticket,
  qty,
  setQty,
  isTeam,
  unit,
  total,
  agenda,
  toggleSession,
  onCheckout,
  onPick,
}: {
  ticket: ReturnType<typeof ticketById>;
  qty: number;
  setQty: (n: number) => void;
  isTeam: boolean;
  unit: number;
  total: number;
  agenda: string[];
  toggleSession: (id: string) => void;
  onCheckout: () => void;
  onPick: (id: string) => void;
}) {
  return (
    <div className="space-y-5">
      <div>
        <p className="text-xs uppercase tracking-wider text-muted">Your booking</p>
        <h3 className="text-lg font-semibold">Live summary</h3>
      </div>

      {!ticket ? (
        <div className="space-y-2">
          <p className="text-sm text-muted">
            No pass selected yet. Chat with NOVA or pick one:
          </p>
          <div className="grid gap-2">
            {TICKETS.map((t) => (
              <button
                key={t.id}
                onClick={() => onPick(t.id)}
                className="flex items-center justify-between rounded-xl border border-line bg-panel px-3 py-2.5 text-left hover:border-violet"
              >
                <span className="text-sm font-medium">{t.name}</span>
                <span className="text-sm text-muted">
                  ${t.price}
                  <span className="text-[11px]"> {t.cadence}</span>
                </span>
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="rounded-2xl border border-line bg-panel p-4">
            <div className="flex items-start justify-between">
              <div>
                <p className="font-semibold">{ticket.name}</p>
                <p className="text-xs text-muted">{ticket.best_for}</p>
              </div>
              <p className="font-bold">${unit}</p>
            </div>
            <div className="mt-3 flex items-center justify-between">
              <span className="text-xs text-muted">
                {isTeam ? "Seats (min 5)" : "Quantity"}
              </span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setQty(Math.max(isTeam ? 5 : 1, qty - 1))}
                  className="h-7 w-7 rounded-lg border border-line text-muted hover:text-fg"
                >
                  −
                </button>
                <span className="w-6 text-center text-sm">{qty}</span>
                <button
                  onClick={() => setQty(qty + 1)}
                  className="h-7 w-7 rounded-lg border border-line text-muted hover:text-fg"
                >
                  +
                </button>
              </div>
            </div>
          </div>

          {agenda.length > 0 && (
            <div>
              <p className="mb-2 text-xs uppercase tracking-wider text-muted">
                Personalized agenda · {agenda.length}
              </p>
              <div className="space-y-1.5">
                {agenda.map((id) => {
                  const s = sessionById(id);
                  if (!s) return null;
                  const tr = trackById(s.track);
                  return (
                    <div
                      key={id}
                      className="flex items-center gap-2 rounded-lg border border-line bg-panel px-3 py-2 text-xs"
                    >
                      <span className="min-w-0 flex-1">
                        <span className="block truncate font-medium">{s.title}</span>
                        <span className="text-muted">
                          Day {s.day} · {s.time} · {tr?.name}
                        </span>
                      </span>
                      <button
                        onClick={() => toggleSession(id)}
                        className="text-muted hover:text-rose"
                      >
                        ✕
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          <div className="rounded-2xl border border-line bg-panel p-4">
            <div className="flex items-center justify-between text-sm text-muted">
              <span>
                {ticket.name} × {qty}
              </span>
              <span>${total.toLocaleString()}</span>
            </div>
            <div className="mt-2 flex items-center justify-between border-t border-line pt-2">
              <span className="font-semibold">Total</span>
              <span className="text-xl font-bold">${total.toLocaleString()}</span>
            </div>
          </div>

          <button onClick={onCheckout} className="btn-primary w-full rounded-xl py-3 text-sm">
            Proceed to AI checkout →
          </button>
        </div>
      )}
    </div>
  );
}

function CheckoutForm({
  ticket,
  qty,
  total,
  form,
  setForm,
  onBack,
  onConfirm,
}: {
  ticket: ReturnType<typeof ticketById>;
  qty: number;
  total: number;
  form: { name: string; email: string; company: string };
  setForm: (f: { name: string; email: string; company: string }) => void;
  onBack: () => void;
  onConfirm: () => void;
}) {
  const ready = form.name.trim() && /\S+@\S+\.\S+/.test(form.email);
  return (
    <div className="space-y-4">
      <button onClick={onBack} className="text-xs text-muted hover:text-fg">
        ← Back to summary
      </button>
      <div>
        <p className="text-xs uppercase tracking-wider text-muted">Checkout</p>
        <h3 className="text-lg font-semibold">Almost there</h3>
      </div>
      <div className="space-y-3">
        <Field
          label="Full name"
          value={form.name}
          onChange={(v) => setForm({ ...form, name: v })}
          placeholder="Ada Lovelace"
        />
        <Field
          label="Email"
          value={form.email}
          onChange={(v) => setForm({ ...form, email: v })}
          placeholder="ada@company.com"
        />
        <Field
          label="Company (optional)"
          value={form.company}
          onChange={(v) => setForm({ ...form, company: v })}
          placeholder="Analytical Engines Inc."
        />
      </div>
      <div className="rounded-2xl border border-line bg-panel p-4 text-sm">
        <div className="flex justify-between text-muted">
          <span>
            {ticket?.name} × {qty}
          </span>
          <span>${total.toLocaleString()}</span>
        </div>
        <div className="mt-2 flex justify-between border-t border-line pt-2 font-semibold">
          <span>Total due</span>
          <span>${total.toLocaleString()}</span>
        </div>
      </div>
      <button
        onClick={onConfirm}
        disabled={!ready}
        className="btn-primary w-full rounded-xl py-3 text-sm disabled:opacity-40"
      >
        Confirm booking · ${total.toLocaleString()}
      </button>
      <p className="text-center text-[11px] text-muted">
        Prototype checkout — no real payment is processed.
      </p>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
}) {
  return (
    <label className="block">
      <span className="mb-1 block text-xs text-muted">{label}</span>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-xl border border-line bg-panel px-3 py-2.5 text-sm outline-none placeholder:text-muted/60 focus:border-violet"
      />
    </label>
  );
}

function Confirmation({
  ref_,
  ticketId,
  qty,
  total,
  agenda,
  name,
}: {
  ref_: string;
  ticketId: string | null;
  qty: number;
  total: number;
  agenda: string[];
  name: string;
}) {
  const ticket = ticketById(ticketId);
  // Deterministic faux-QR from the booking ref.
  const cells = useMemo(() => {
    let seed = 0;
    for (const ch of ref_) seed = (seed * 31 + ch.charCodeAt(0)) >>> 0;
    return Array.from({ length: 49 }, (_, i) => {
      seed = (seed * 1103515245 + 12345) & 0x7fffffff;
      return ((seed >> (i % 7)) & 1) === 1;
    });
  }, [ref_]);

  return (
    <div className="animate-rise space-y-4">
      <div className="text-center">
        <div className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-emerald/15 text-2xl">
          ✓
        </div>
        <h3 className="mt-2 text-lg font-semibold">You're going to TechNova 2026!</h3>
        <p className="text-xs text-muted">Confirmation sent to your inbox.</p>
      </div>

      <div className="overflow-hidden rounded-2xl border border-violet/40 bg-gradient-to-br from-panel to-ink">
        <div className="dotted-badge flex items-center justify-between bg-gradient-to-r from-violet/20 to-cyan/20 px-4 py-3">
          <div>
            <p className="text-[10px] uppercase tracking-widest text-violet-2">
              Digital Badge
            </p>
            <p className="font-semibold">{name || "Attendee"}</p>
          </div>
          <div className="grid grid-cols-7 gap-[2px] rounded bg-white/5 p-1.5">
            {cells.map((on, i) => (
              <span
                key={i}
                className={`h-[5px] w-[5px] rounded-[1px] ${on ? "bg-fg" : "bg-transparent"}`}
              />
            ))}
          </div>
        </div>
        <div className="space-y-2 p-4 text-sm">
          <Row label="Pass" value={`${ticket?.name ?? "—"} × ${qty}`} />
          <Row label="Booking ref" value={ref_} mono />
          <Row label="Sessions saved" value={`${agenda.length} in your agenda`} />
          <Row label="Total paid" value={`$${total.toLocaleString()}`} />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <button className="rounded-xl border border-line bg-panel py-2.5 text-sm hover:border-violet">
          Add to calendar
        </button>
        <button className="rounded-xl border border-line bg-panel py-2.5 text-sm hover:border-violet">
          Invite a colleague
        </button>
      </div>
      <p className="text-center text-[11px] text-muted">
        Prototype confirmation — no real ticket is issued.
      </p>
    </div>
  );
}

function Row({ label, value, mono }: { label: string; value: string; mono?: boolean }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-muted">{label}</span>
      <span className={mono ? "font-mono text-cyan" : "font-medium"}>{value}</span>
    </div>
  );
}
