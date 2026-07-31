import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "TechNova 2026 — The Global AI & Emerging Tech Summit",
  description:
    "Book your TechNova 2026 pass in seconds with NOVA, our AI booking concierge that recommends your ticket and builds a personalized agenda end-to-end.",
  openGraph: {
    title: "TechNova 2026 — AI-Powered Ticket Booking",
    description:
      "An AI concierge that books your conference ticket and builds your agenda in one conversation.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <div className="aurora" aria-hidden />
        {children}
      </body>
    </html>
  );
}
