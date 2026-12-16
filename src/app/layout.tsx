import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Fort Sterling Crafting Helper — Albion Online",
  description:
    "Tools lengkap & mudah dipahami untuk crafter Fort Sterling di Albion Online: live market profit finder, kalkulator RRR & Focus, refining Planks +40%, dan panduan pemula tanpa gather.",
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
