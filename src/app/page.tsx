import { BookingProvider } from "@/components/booking/BookingProvider";
import { FloatingLauncher } from "@/components/booking/FloatingLauncher";
import { Nav } from "@/components/site/Nav";
import { Hero } from "@/components/site/Hero";
import { Marquee } from "@/components/site/Marquee";
import { AIFeatures } from "@/components/site/AIFeatures";
import { Tracks } from "@/components/site/Tracks";
import { Speakers } from "@/components/site/Speakers";
import { Schedule } from "@/components/site/Schedule";
import { Tickets } from "@/components/site/Tickets";
import { Footer } from "@/components/site/Footer";

export default function Home() {
  return (
    <BookingProvider>
      <Nav />
      <main className="flex-1">
        <Hero />
        <Marquee />
        <AIFeatures />
        <Tracks />
        <Speakers />
        <Schedule />
        <Tickets />
      </main>
      <Footer />
      <FloatingLauncher />
    </BookingProvider>
  );
}
