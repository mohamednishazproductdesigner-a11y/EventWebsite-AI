"use client";

import { useBooking } from "./BookingProvider";

export function BookButton({
  ticketId,
  className = "",
  children,
}: {
  ticketId?: string;
  className?: string;
  children?: React.ReactNode;
}) {
  const { open } = useBooking();
  return (
    <button onClick={() => open(ticketId)} className={className}>
      {children ?? "Book with AI"}
    </button>
  );
}
