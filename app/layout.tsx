import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { AtelierStoreProvider } from "@/components/AtelierStoreProvider";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Aire Bliss | Fine Fragrance House — Crafted in India",
  description:
    "A modern Eau de Parfum house crafted in India with hand-harvested botanicals, 25% extrait concentration, and warm amber notes.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${plusJakarta.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col bg-[#0D0B09] text-[#F3EFE6] font-sans">
        <SmoothScrollProvider>
          <AtelierStoreProvider>{children}</AtelierStoreProvider>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
