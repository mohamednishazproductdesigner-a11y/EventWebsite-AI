"use client";

import { useBooking } from "./BookingProvider";

export function FloatingLauncher() {
  const { open } = useBooking();
  return (
    <button
      onClick={() => open()}
      className="btn-primary fixed bottom-5 right-5 z-30 flex items-center gap-2 rounded-full px-5 py-3.5 text-sm shadow-2xl"
      aria-label="Open the AI booking concierge"
    >
      <span className="relative flex h-2 w-2">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ink/50" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-ink" />
      </span>
      Ask NOVA · Book with AI
    </button>
  );
}
