import { Header } from "./components/home/Header";
import { Hero } from "./components/home/Hero";
import { TrustStrip } from "./components/home/TrustStrip";
import { PopularCars } from "./components/home/PopularCars";
import { BrowseShortcuts } from "./components/home/BrowseShortcuts";
import { HowItWorks } from "./components/home/HowItWorks";
import { Footer } from "./components/home/Footer";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-slate-100 text-navy">
      <Header />
      <main>
        <Hero />
        <TrustStrip />
        <PopularCars />
        <BrowseShortcuts />
        <HowItWorks />
      </main>
      <Footer />
    </div>
  );
}
