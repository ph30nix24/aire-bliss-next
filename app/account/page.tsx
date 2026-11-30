import { Suspense } from "react";
import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { AccountClient } from "@/components/account/AccountClient";
import { AtelierFooter } from "@/components/AtelierFooter";
import { AtelierDrawers } from "@/components/AtelierDrawers";

export const metadata: Metadata = {
  title: "Member Account | Aire Bliss — Fine Fragrance House",
  description:
    "Manage your private Aire Bliss atelier profile, order history, saved delivery addresses, and fragrance wardrobe.",
};

export default function AccountPage() {
  return (
    <div className="relative bg-[#0D0B09] text-[#F3EFE6]">
      <Navbar />

      <main className="relative z-10 bg-[#0D0B09]">
        <Suspense
          fallback={<div className="min-h-[100svh] w-full bg-[#0D0B09]" />}
        >
          <AccountClient />
        </Suspense>
      </main>

      <AtelierFooter />

      <AtelierDrawers />
    </div>
  );
}
