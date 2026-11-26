import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { ShopArchiveClient } from "@/components/ShopArchiveClient";
import { AtelierFooter } from "@/components/AtelierFooter";
import { AtelierDrawers } from "@/components/AtelierDrawers";

export const metadata: Metadata = {
  title: "The Complete Collection | Aire Bliss — Fine Fragrance House",
  description:
    "Discover the olfactory masterpieces of the Aire Bliss atelier—small-batch extraits, attars, and room fragrances.",
};

export default function ShopPage() {
  return (
    <div className="relative bg-[#0D0B09] text-[#F3EFE6]">
      <Navbar />

      <main className="relative z-10 bg-[#0D0B09]">
        <ShopArchiveClient />
      </main>

      <AtelierFooter />

      <AtelierDrawers />
    </div>
  );
}
