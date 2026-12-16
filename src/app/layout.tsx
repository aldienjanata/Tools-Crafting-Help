import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Albion Crafting & Refining Helper — Semua Kota & Black Market",
  description:
    "Tools crafting & refining Albion Online mobile-friendly untuk semua kota (Fort Sterling, Martlock, Lymhurst, Bridgewatch, Thetford, Caerleon, Brecilien): harga live AODP, kalkulator RRR & Focus, dan panduan pemula tanpa gather.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className="h-full antialiased dark">
      <body className="min-h-full flex flex-col bg-[#090d16] text-slate-100 selection:bg-amber-500/30 selection:text-amber-200">
        {children}
      </body>
    </html>
  );
}
