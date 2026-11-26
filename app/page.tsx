import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { BestSellersShowcase } from "@/components/BestSellersShowcase";
import { SignatureStory } from "@/components/SignatureStory";
import { Collections } from "@/components/Collections";
import {
  AtelierFooter,
  AtelierPhilosophy,
} from "@/components/AtelierFooter";
import { AtelierDrawers } from "@/components/AtelierDrawers";

export default function Home() {
  return (
    <div className="relative bg-[#0D0B09] text-[#F3EFE6]">
      <Navbar />

      {/* Primary Content Landmark (sits above sticky reveal footer) */}
      <main className="relative z-10 bg-[#0D0B09]">
        <Hero />
        <Marquee />
        <BestSellersShowcase />
        <SignatureStory />
        <Collections />
        <AtelierPhilosophy />
      </main>

      <AtelierFooter />

      <AtelierDrawers />
    </div>
  );
}
