"use client";

import {
  AlertOctagon,
  BookOpen,
  Calculator,
  CheckCircle2,
  Compass,
  Crown,
  Flame,
  Layers,
  MapPin,
  PackageCheck,
  ShieldAlert,
  ShoppingBag,
} from "lucide-react";
import { ALL_CRAFT_CITIES, CITY_SPECIALTIES } from "@/lib/albion/constants";
import type { CraftingCity } from "@/lib/albion/types";

interface CityCraftingGuideProps {
  craftCity: CraftingCity;
  onSelectCity: (city: CraftingCity) => void;
  onJumpToTab: (tab: "finder" | "calculator" | "refining") => void;
}

export function CityCraftingGuide({
  craftCity,
  onSelectCity,
  onJumpToTab,
}: CityCraftingGuideProps) {
  return (
    <div className="space-y-5 sm:space-y-6">
      {/* Hero Summary */}
      <div className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-slate-900 via-slate-900 to-amber-950/30 p-4 sm:p-6 space-y-3">
        <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-300">
          <Compass className="w-4 h-4 shrink-0" />
          Roadmap Lengkap Semua Kota • Modal Silver Banyak • Akun Premium • Tanpa Gather
        </div>
        <h2 className="text-lg sm:text-2xl font-extrabold text-white">
          Panduan Crafting &amp; Refining Albion Online (Multi-Kota)
        </h2>
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-4xl">
          Di Albion Online, crafter kaya{" "}
          <strong className="text-amber-300">tidak perlu gather sendiri</strong>.
          Dengan <strong>modal silver + akun Premium (Tax 4% + 10.000 Focus/hari)</strong>,
          kunci utamanya adalah: beli bahan lewat <strong>Buy Order</strong>,{" "}
          craft/refine di <strong>kota yang punya bonus item tersebut</strong>,
          isi <strong>Journal</strong>, lalu jual di kota termahal atau Black Market.
        </p>
      </div>

      {/* Cheat Sheet All 7 Cities */}
      <div className="rounded-2xl border border-sky-500/25 bg-slate-900/80 p-4 sm:p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-sky-300 font-bold text-sm">
            <MapPin className="w-5 h-5 shrink-0" />
            1. Peta Bonus Semua Kota Albion (Klik Kota Untuk Cek Peluangnya!)
          </div>
          <span className="text-xs text-slate-400">
            Kota aktif saat ini:{" "}
            <strong className="text-amber-300">{craftCity}</strong>
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
          {ALL_CRAFT_CITIES.map((city) => {
            const spec = CITY_SPECIALTIES[city];
            const isSelected = craftCity === city;
            return (
              <button
                key={city}
                type="button"
                onClick={() => onSelectCity(city)}
                className={`text-left rounded-xl p-3.5 border transition-all cursor-pointer space-y-2 ${
                  isSelected
                    ? "bg-sky-500/15 border-sky-400/60 shadow-lg shadow-sky-500/10"
                    : "bg-slate-950/75 border-slate-800 hover:border-slate-700"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-bold text-sm text-white">{city}</span>
                  <span
                    className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                      city === "Caerleon"
                        ? "bg-rose-500/15 text-rose-300"
                        : city === "Brecilien"
                          ? "bg-teal-500/15 text-teal-300"
                          : "bg-emerald-500/15 text-emerald-300"
                    }`}
                  >
                    {spec.zoneType}
                  </span>
                </div>
                <div className="text-[11px] text-amber-300 font-semibold">
                  Refining: {spec.refining}
                </div>
                <div className="text-[11px] text-slate-300 leading-relaxed">
                  Craft (+15%): {spec.crafting.join(", ")}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Buy Order & Premium Strategy */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5">
        <div className="rounded-2xl border border-amber-500/25 bg-slate-900/80 p-4 sm:p-5 space-y-3">
          <div className="flex items-center gap-2 text-amber-300 font-bold text-sm">
            <ShoppingBag className="w-5 h-5 shrink-0" />
            2. Cara Beli Bahan Tanpa Gather (Wajib Buy Order)
          </div>
          <div className="rounded-xl bg-slate-950/80 border border-slate-800 p-3 space-y-1 text-xs">
            <div className="font-bold text-emerald-300">
              ✅ Pasang BUY ORDER (Hemat 5%–15% Modal)
            </div>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Jangan langsung klik tombol Buy (Instant Buy). Buka Market → pilih
              bahan → klik <strong>Buy Order</strong> → pasang 1 Silver di atas
              order tertinggi (setup fee 2.5%), tunggu terisi sambil aktivitas lain.
            </p>
          </div>
          <div className="rounded-xl bg-slate-950/80 border border-slate-800 p-3 space-y-1 text-xs">
            <div className="font-bold text-sky-300">
              🚚 Arbitrage Bahan Baku Antar Kota Royal (100% Aman)
            </div>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Bahan mentah paling murah di kota biomanya: <strong>Logs</strong>{" "}
              (Lymhurst), <strong>Ore</strong> (Fort Sterling),{" "}
              <strong>Fiber</strong> (Thetford), <strong>Hide</strong>{" "}
              (Bridgewatch), <strong>Stone</strong> (Martlock). Tapi kalau malas
              jalan, beli di kota tempat kamu craft pakai Buy Order tetap bisa untung!
            </p>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-4 sm:p-5 space-y-3">
          <div className="flex items-center gap-2 text-emerald-300 font-bold text-sm">
            <Crown className="w-5 h-5 text-amber-400 shrink-0" />
            3. Strategi Akun Premium + Modal Silver Banyak
          </div>
          <div className="space-y-2.5 text-xs text-slate-300">
            <div className="rounded-xl bg-slate-950/80 border border-slate-800 p-3">
              <strong className="text-amber-300">
                Fase 1 — Naikin Spec Tanpa Focus (T4.0–T5.0):
              </strong>{" "}
              Saat spec 0, Focus terlalu boros. Craft massal item T4/T5 tanpa
              Focus sambil bawa <strong>Empty Journal</strong>.
            </div>
            <div className="rounded-xl bg-slate-950/80 border border-slate-800 p-3 flex items-start gap-2">
              <Flame className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
              <div>
                <strong className="text-sky-300">
                  Fase 2 — Bakar 10.000 Focus/Hari:
                </strong>{" "}
                Pakai Focus <strong>hanya</strong> di barang{" "}
                <strong>T6–T8 / `.2`–`.3`</strong> atau{" "}
                <strong>Refining T6–T8</strong> agar nilai Silver/Focus maksimal.
              </div>
            </div>
            <div className="rounded-xl bg-slate-950/80 border border-slate-800 p-3 flex items-start gap-2">
              <BookOpen className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <strong className="text-emerald-300">
                  Fase 3 — Profit dari Full Journal:
                </strong>{" "}
                Banyak item terlihat BEP di kalkulator biasa, tapi untung besar
                begitu dihitung bersama penjualan <strong>Full Journal</strong>!
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Where to sell */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-4 sm:p-5 space-y-3">
        <div className="flex items-center gap-2 text-rose-300 font-bold text-sm">
          <PackageCheck className="w-5 h-5 shrink-0" />
          4. Jual Di Mana? (Royal Cities vs Black Market)
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
          <div className="rounded-xl bg-sky-950/30 border border-sky-500/30 p-3.5 space-y-1.5">
            <div className="font-bold text-sky-300">
              A. Royal Cities (100% Aman)
            </div>
            <p className="text-slate-300 text-[11px] leading-relaxed">
              Cocok untuk item meta PvP/PvE (*Cleric Robe, Battleaxe, 1H Spear,
              Mercenary Jacket, Guardian Helmet, Bags, Planks*). Jual pakai{" "}
              <strong>Sell Order</strong> (4% Tax Premium + 2.5% Setup Fee = 6.5%).
            </p>
          </div>
          <div className="rounded-xl bg-rose-950/25 border border-rose-500/30 p-3.5 space-y-1.5">
            <div className="font-bold text-rose-300">
              B. Caerleon Black Market (⚠️ Red Zone)
            </div>
            <p className="text-slate-300 text-[11px] leading-relaxed flex items-start gap-1.5">
              <ShieldAlert className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <span>
                Cocok untuk mass crafting T4–T6 non-artifact. Instant sell ke Buy
                Order BM cuma kena <strong>4% Tax</strong> (0% setup fee). Wajib
                waspada ganker di Red Zone!
              </span>
            </p>
          </div>
          <div className="rounded-xl bg-amber-950/20 border border-amber-500/30 p-3.5 space-y-1.5">
            <div className="font-bold text-amber-300">
              C. Brecilien (Mists Hub)
            </div>
            <p className="text-slate-300 text-[11px] leading-relaxed">
              Harga gear solo Mists (1H Spear, Battleaxe, Cursed, Guardian
              Helmet, Bag, Cape) sering tinggi di Brecilien, tapi masuknya
              lewat portal Mists.
            </p>
          </div>
        </div>
      </div>

      {/* Quick Action Footer */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1 text-xs text-slate-300 max-w-3xl">
          <div className="text-sm font-bold text-white flex items-center gap-2">
            <AlertOctagon className="w-4 h-4 text-amber-400 shrink-0" />
            Checklist Cepat Anti Rugi
          </div>
          <p>
            Pilih kota → cek peluang profit → klik <strong>Simulasi</strong>{" "}
            → cocokkan dengan harga &amp; volume harian di Market in-game →
            pasang Buy Order → Craft &amp; Jual!
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => onJumpToTab("refining")}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-sky-500/20 hover:bg-sky-500/30 border border-sky-500/40 text-sky-200 text-xs font-bold cursor-pointer"
          >
            <Layers className="w-4 h-4" />
            Cek Refining Semua Kota
          </button>
          <button
            type="button"
            onClick={() => onJumpToTab("finder")}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold cursor-pointer"
          >
            <Calculator className="w-4 h-4" />
            Cari Barang Cuan
          </button>
        </div>
      </div>

      <div className="text-center text-[11px] text-slate-500 flex items-center justify-center gap-1.5">
        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
        Rumus RRR, Tax 4%/8%, Setup Fee 2.5%, dan Station Fee sesuai mekanik resmi Albion Online.
      </div>
    </div>
  );
}
