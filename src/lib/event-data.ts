// Central content for TechNova 2026 — a fictional global AI & emerging-tech summit.
// Everything the site and the AI assistant know about the event lives here.

export const EVENT = {
  name: "TechNova 2026",
  tagline: "The Global AI & Emerging Tech Summit",
  edition: "9th Edition",
  dates: "November 12–14, 2026",
  shortDates: "Nov 12–14, 2026",
  venue: "Moscone West, San Francisco",
  format: "In-person + Live virtual",
  heroStats: [
    { value: "6,500+", label: "Attendees" },
    { value: "140", label: "Speakers" },
    { value: "90", label: "Exhibitors" },
    { value: "5", label: "Tracks" },
  ],
} as const;

export type Track = {
  id: string;
  name: string;
  blurb: string;
  color: string; // tailwind-ish accent used in UI
  icon: string;
};

export const TRACKS: Track[] = [
  { id: "ai", name: "Applied AI & Agents", blurb: "Ship agents, RAG, evals and LLM products that survive production.", color: "violet", icon: "◆" },
  { id: "infra", name: "Cloud, Infra & DevTools", blurb: "Platforms, edge, observability and the developer experience layer.", color: "cyan", icon: "▲" },
  { id: "security", name: "Security & Trust", blurb: "AI safety, red-teaming, identity and zero-trust at scale.", color: "emerald", icon: "●" },
  { id: "product", name: "Product, Design & Growth", blurb: "AI-native product craft, design systems and go-to-market.", color: "amber", icon: "■" },
  { id: "hardware", name: "Robotics & Hardware", blurb: "Humanoids, sensors, chips and the physical edge of intelligence.", color: "rose", icon: "◇" },
];

export type Ticket = {
  id: string;
  name: string;
  price: number;
  cadence: string;
  highlight?: boolean;
  best_for: string;
  perks: string[];
};

export const TICKETS: Ticket[] = [
  {
    id: "expo",
    name: "Expo Pass",
    price: 99,
    cadence: "one-time",
    best_for: "Curious builders & job-seekers exploring the ecosystem.",
    perks: [
      "Full expo floor — 90 exhibitors",
      "All keynote livestreams",
      "Startup Alley & demo stages",
      "AI Networking Matchmaker (basic)",
    ],
  },
  {
    id: "pro",
    name: "Professional",
    price: 549,
    cadence: "one-time",
    highlight: true,
    best_for: "Engineers, PMs & founders who want the full 3-day program.",
    perks: [
      "Everything in Expo Pass",
      "All 5 tracks & 120+ sessions",
      "Hands-on workshops & labs",
      "AI Agenda Builder + session recordings",
      "Full AI Networking Matchmaker",
    ],
  },
  {
    id: "vip",
    name: "VIP All-Access",
    price: 1399,
    cadence: "one-time",
    best_for: "Leaders who want front-row access and the inner circle.",
    perks: [
      "Everything in Professional",
      "Reserved front-row keynote seating",
      "Speaker & founder dinners",
      "Private VIP lounge + concierge",
      "1:1 curated intro meetings",
    ],
  },
  {
    id: "team",
    name: "Team (5+)",
    price: 459,
    cadence: "per seat",
    best_for: "Teams rolling out AI together — volume pricing per seat.",
    perks: [
      "All Professional benefits per seat",
      "Shared team dashboard",
      "Group AI Agenda coordination",
      "Dedicated onboarding manager",
      "Invoice & PO billing",
    ],
  },
];

export type Speaker = {
  id: string;
  name: string;
  role: string;
  org: string;
  track: string;
  initials: string;
};

export const SPEAKERS: Speaker[] = [
  { id: "s1", name: "Dr. Aïsha Karim", role: "Chief AI Scientist", org: "Northwind Labs", track: "ai", initials: "AK" },
  { id: "s2", name: "Marco Ferretti", role: "VP Platform Eng", org: "Helios Cloud", track: "infra", initials: "MF" },
  { id: "s3", name: "Lena Osei", role: "Head of AI Safety", org: "Sentinel", track: "security", initials: "LO" },
  { id: "s4", name: "Priya Nandakumar", role: "Director of Product", org: "Lumen", track: "product", initials: "PN" },
  { id: "s5", name: "Kenji Watanabe", role: "Robotics Lead", org: "Atlas Dynamics", track: "hardware", initials: "KW" },
  { id: "s6", name: "Sofia Alvarez", role: "Founder & CEO", org: "Vecta AI", track: "ai", initials: "SA" },
  { id: "s7", name: "Tom Brandt", role: "Principal Engineer", org: "EdgeStack", track: "infra", initials: "TB" },
  { id: "s8", name: "Amara Diallo", role: "Design Systems Lead", org: "Prism", track: "product", initials: "AD" },
];

export type Session = {
  id: string;
  title: string;
  track: string;
  day: 1 | 2 | 3;
  time: string;
  level: "Intro" | "Intermediate" | "Advanced";
  speaker: string; // speaker id
  tags: string[];
};

export const SESSIONS: Session[] = [
  { id: "a1", title: "Opening Keynote: The Agentic Decade", track: "ai", day: 1, time: "09:00", level: "Intro", speaker: "s1", tags: ["agents", "keynote", "vision"] },
  { id: "a2", title: "Building Agents That Don't Break in Production", track: "ai", day: 1, time: "11:00", level: "Advanced", speaker: "s6", tags: ["agents", "evals", "production"] },
  { id: "a3", title: "RAG Is Dead, Long Live Retrieval", track: "ai", day: 2, time: "10:00", level: "Intermediate", speaker: "s1", tags: ["rag", "retrieval", "search"] },
  { id: "i1", title: "The Edge Is the New Datacenter", track: "infra", day: 1, time: "13:30", level: "Intermediate", speaker: "s7", tags: ["edge", "infra", "latency"] },
  { id: "i2", title: "Observability for LLM Systems", track: "infra", day: 2, time: "11:30", level: "Advanced", speaker: "s2", tags: ["observability", "ops", "llm"] },
  { id: "s_1", title: "Red-Teaming Your Own Agents", track: "security", day: 1, time: "15:00", level: "Advanced", speaker: "s3", tags: ["security", "red-team", "agents"] },
  { id: "s_2", title: "Identity & Trust in an AI-First World", track: "security", day: 3, time: "10:00", level: "Intermediate", speaker: "s3", tags: ["identity", "zero-trust", "trust"] },
  { id: "p1", title: "Designing AI-Native Products", track: "product", day: 2, time: "09:00", level: "Intro", speaker: "s4", tags: ["product", "ux", "ai-native"] },
  { id: "p2", title: "Design Systems for Generative UI", track: "product", day: 2, time: "14:00", level: "Intermediate", speaker: "s8", tags: ["design", "ui", "systems"] },
  { id: "h1", title: "Humanoids Leave the Lab", track: "hardware", day: 3, time: "11:00", level: "Intro", speaker: "s5", tags: ["robotics", "hardware", "humanoids"] },
  { id: "h2", title: "On-Device Intelligence at the Physical Edge", track: "hardware", day: 3, time: "13:00", level: "Advanced", speaker: "s5", tags: ["hardware", "edge", "chips"] },
  { id: "x1", title: "Closing Keynote: What We Build Next", track: "ai", day: 3, time: "16:00", level: "Intro", speaker: "s6", tags: ["keynote", "vision", "closing"] },
];

export const EXHIBITORS = [
  "Northwind Labs", "Helios Cloud", "Sentinel", "Lumen", "Atlas Dynamics",
  "Vecta AI", "EdgeStack", "Prism", "Quantic", "Nimbus", "Forge", "Halo Data",
  "Cortex", "Vantage", "Beacon", "Relay", "Synth", "Orbital",
];

export function ticketById(id: string | null | undefined) {
  return TICKETS.find((t) => t.id === id) ?? null;
}
export function sessionById(id: string) {
  return SESSIONS.find((s) => s.id === id) ?? null;
}
export function speakerById(id: string) {
  return SPEAKERS.find((s) => s.id === id) ?? null;
}
export function trackById(id: string) {
  return TRACKS.find((t) => t.id === id) ?? null;
}
