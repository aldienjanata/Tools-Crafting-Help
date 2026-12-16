"use client";

import { useMemo, useState } from "react";
import { Calculator, Layers, Plus, TrendingUp } from "lucide-react";
import { formatPriceAge } from "@/lib/albion/calculator";
import type {
  CraftCalculationResult,
  CraftingCity,
  Enchantment,
  ResolvedCraftItem,
  Tier,
} from "@/lib/albion/types";
import { formatCompactSilver, formatSilver } from "@/lib/format";
import { ItemIcon } from "./ItemIcon";

interface RefiningLabProps {
  refiningResults: CraftCalculationResult[];
  craftCity: CraftingCity;
  useFocus: boolean;
  onSelectForCalculator: (item: ResolvedCraftItem) => void;
  onAddToShoppingList: (item: ResolvedCraftItem, qty: number) => void;
}

const RESOURCE_TABS: Array<{
  key: "current_city" | "all" | "PLANKS" | "LEATHER" | "CLOTH" | "METALBAR" | "STONEBLOCK";
  label: string;
}> = [
  { key: "current_city", label: "Bonus Kota Ini (+40%)" },
  { key: "all", label: "Semua Bahan" },
  { key: "PLANKS", label: "Planks (Fort Sterling)" },
  { key: "LEATHER", label: "Leather (Martlock)" },
  { key: "CLOTH", label: "Cloth (Lymhurst)" },
  { key: "METALBAR", label: "Metal Bars (Thetford)" },
  { key: "STONEBLOCK", label: "Stone Blocks (Bridgewatch)" },
];

export function RefiningLab({
  refiningResults,
  craftCity,
  useFocus,
  onSelectForCalculator,
  onAddToShoppingList,
}: RefiningLabProps) {
  const [resourceFilter, setResourceFilter] = useState<
    "current_city" | "all" | "PLANKS" | "LEATHER" | "CLOTH" | "METALBAR" | "STONEBLOCK"
  >("current_city");
  const [tierFilter, setTierFilter] = useState<Tier | "all">("all");
  const [enchantFilter, setEnchantFilter] = useState<Enchantment | "all">("all");

  const filtered = useMemo(() => {
    return refiningResults
      .filter((r) => {
        if (resourceFilter === "current_city" && !r.isCityBonusActive) {
          return false;
        }
        if (
          resourceFilter !== "all" &&
          resourceFilter !== "current_city" &&
          r.item.baseKey !== resourceFilter
        ) {
          return false;
        }
        if (tierFilter !== "all" && r.item.tier !== tierFilter) return false;
        if (enchantFilter !== "all" && r.item.enchantment !== enchantFilter)
          return false;
        return true;
      })
      .sort((a, b) => b.netProfitPerUnit - a.netProfitPerUnit);
  }, [refiningResults, resourceFilter, tierFilter, enchantFilter]);

  return (
    <div className="space-y-4 sm:space-y-5">
      {/* Intro Banner */}
      <div className="rounded-2xl border border-sky-500/30 bg-gradient-to-r from-sky-950/60 via-slate-900 to-emerald-950/40 p-4 sm:p-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1.5 max-w-3xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-sky-300">
              <Layers className="w-4 h-4" />
              Refining Semua Kota Royal (+40% Bonus Spesialisasi)
            </div>
            <h2 className="text-base sm:text-lg font-extrabold text-white">
              Olahan Bahan Baku (Raw → Refined) Tanpa Gather Sendiri
            </h2>
            <p className="text-xs text-slate-300 leading-relaxed">
              Setiap kota Royal punya bonus{" "}
              <strong className="text-emerald-300">+40% Refining</strong>:{" "}
              <strong>Fort Sterling</strong> (Planks), <strong>Martlock</strong>{" "}
              (Leather), <strong>Lymhurst</strong> (Cloth),{" "}
              <strong>Thetford</strong> (Metal Bars), <strong>Bridgewatch</strong>{" "}
              (Stone Blocks). Tip: ubah pengaturan{" "}
              <em>&ldquo;Beli di: Royal Termurah&rdquo;</em> untuk melihat untung
              maksimal beli bahan mentah lintas kota!
            </p>
          </div>
          <div className="rounded-xl bg-slate-950/80 border border-slate-800 p-3 text-[11px] space-y-1 shrink-0 font-mono">
            <div className="text-slate-400 font-sans font-semibold">
              Rasio Refining:
            </div>
            <div className="text-slate-200">T4: 2 Raw + 1 T3 Refined</div>
            <div className="text-slate-200">T5: 3 Raw + 1 T4 Refined</div>
            <div className="text-slate-200">T6: 4 Raw + 1 T5 Refined</div>
            <div className="text-slate-200">T7/8: 5 Raw + 1 Prev Refined</div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-3.5 sm:p-4 space-y-3">
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {RESOURCE_TABS.map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setResourceFilter(tab.key)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer shrink-0 ${
                resourceFilter === tab.key
                  ? "bg-sky-500/20 text-sky-300 border border-sky-500/40"
                  : "bg-slate-950/70 text-slate-400 border border-slate-800 hover:text-slate-200"
              }`}
            >
              {tab.key === "current_city"
                ? `Bonus ${craftCity} (+40%)`
                : tab.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex rounded-xl bg-slate-950/80 border border-slate-800 p-0.5">
              {(["all", 3, 4, 5, 6, 7, 8] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTierFilter(t)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold cursor-pointer ${
                    tierFilter === t
                      ? "bg-amber-500/20 text-amber-300"
                      : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  {t === "all" ? "Semua" : `T${t}`}
                </button>
              ))}
            </div>

            <div className="inline-flex rounded-xl bg-slate-950/80 border border-slate-800 p-0.5">
              {(["all", 0, 1, 2, 3] as const).map((e) => (
                <button
                  key={e}
                  type="button"
                  onClick={() => setEnchantFilter(e)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold cursor-pointer ${
                    enchantFilter === e
                      ? "bg-emerald-500/20 text-emerald-300"
                      : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  {e === "all" ? "All .X" : `.${e}`}
                </button>
              ))}
            </div>
          </div>

          <div className="text-[11px] text-slate-400 flex items-center gap-1.5">
            <TrendingUp className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
            <span>
              Mulai spec di <strong>T4.0–T5.1</strong>, bakar Focus di{" "}
              <strong className="text-sky-300">T6.2–T8</strong>.
            </span>
          </div>
        </div>
      </div>

      {/* MOBILE CARD VIEW (<768px) */}
      <div className="md:hidden space-y-3">
        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-slate-800 bg-slate-900/75 p-6 text-center text-xs text-slate-400">
            Kota <strong>{craftCity}</strong> tidak memiliki bonus refining (+40%).
            Pilih tab <strong>Semua Bahan</strong> atau pilih salah satu jenis
            bahan di atas untuk mengecek kota lain.
          </div>
        ) : (
          filtered.map((res) => {
            const isProfit = res.netProfitPerUnit > 0;
            const costPerUnit = res.effectiveMaterialCost + res.stationFeeTotal;
            return (
              <div
                key={res.item.id}
                className="rounded-2xl border border-slate-800 bg-slate-900/85 p-4 space-y-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <ItemIcon
                      itemId={res.item.iconId}
                      alt={res.item.displayName}
                      size={40}
                    />
                    <div className="min-w-0">
                      <div className="font-bold text-sm text-white truncate">
                        {res.item.displayName}
                      </div>
                      <div className="flex flex-wrap items-center gap-1.5 mt-0.5 text-[10px]">
                        <span
                          className={`px-1.5 py-0.5 rounded font-semibold ${
                            res.isCityBonusActive
                              ? "bg-sky-500/15 text-sky-300 border border-sky-500/30"
                              : "bg-slate-800 text-slate-400"
                          }`}
                        >
                          Bonus: {res.item.bonusCity}
                        </span>
                        <span className="text-slate-400">
                          RRR {res.rrrPercent.toFixed(1)}% •{" "}
                          {formatPriceAge(res.oldestPriceHours)}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="text-right shrink-0 font-mono">
                    {res.hasMissingPrices ? (
                      <span className="text-xs text-slate-500">Data kurang</span>
                    ) : (
                      <>
                        <div
                          className={`text-base font-extrabold ${
                            isProfit ? "text-emerald-400" : "text-rose-400"
                          }`}
                        >
                          {isProfit ? "+" : ""}
                          {formatSilver(res.netProfitPerUnit)}
                        </div>
                        <div className="text-[10px] text-slate-400">
                          500x: {formatCompactSilver(res.netProfitPerUnit * 500)}
                        </div>
                      </>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs bg-slate-950/75 rounded-xl p-2.5 border border-slate-800/80">
                  <div>
                    <div className="text-[10px] text-slate-400">Biaya Bersih</div>
                    <div className="font-mono font-semibold text-slate-200">
                      {res.hasMissingPrices ? "—" : formatSilver(costPerUnit)}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-[10px] text-slate-400">
                      Jual ({res.sellCity})
                    </div>
                    <div className="font-mono font-semibold text-emerald-300">
                      {res.sellUnitPrice > 0
                        ? formatSilver(res.sellUnitPrice)
                        : "—"}
                    </div>
                  </div>
                </div>

                <div className="text-[11px] text-slate-400 space-y-0.5">
                  {res.materials.map((m) => (
                    <div key={m.itemId}>
                      <strong className="text-sky-300">
                        {m.quantityPerCraft}x
                      </strong>{" "}
                      {m.label}{" "}
                      <span className="text-slate-500">
                        ({formatSilver(m.unitPrice)} @ {m.sourceCity})
                      </span>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-2 gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => onSelectForCalculator(res.item)}
                    className="py-2.5 px-3 rounded-xl bg-sky-500/15 hover:bg-sky-500/25 text-sky-300 border border-sky-500/30 font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Calculator className="w-3.5 h-3.5" />
                    Simulasi
                  </button>
                  <button
                    type="button"
                    onClick={() => onAddToShoppingList(res.item, 500)}
                    className="py-2.5 px-3 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 text-amber-300 border border-amber-500/30 font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    +500x
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* DESKTOP TABLE VIEW (>=768px) */}
      <div className="hidden md:block rounded-2xl border border-slate-800 bg-slate-900/75 overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-800 bg-slate-950/70 text-[11px] uppercase tracking-wider text-slate-400">
                <th className="py-3 px-4">Hasil Refining &amp; Kota Bonus</th>
                <th className="py-3 px-3">Resep Bahan &amp; Kota Beli</th>
                <th className="py-3 px-3 text-right">Biaya Bersih</th>
                <th className="py-3 px-3">Jual Terbaik</th>
                <th className="py-3 px-3 text-right">Profit / Unit</th>
                <th className="py-3 px-3 text-right">Profit 500x</th>
                <th className="py-3 px-3 text-center">Data</th>
                <th className="py-3 px-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/70 text-xs">
              {filtered.length === 0 ? (
                <tr>
                  <td
                    colSpan={8}
                    className="py-10 px-4 text-center text-slate-400"
                  >
                    Kota <strong>{craftCity}</strong> tidak punya bonus refining
                    (+40%). Pilih <strong>Semua Bahan</strong> atau pilih
                    Planks/Leather/Cloth/Metal/Stone di atas.
                  </td>
                </tr>
              ) : (
                filtered.map((res) => {
                  const isProfit = res.netProfitPerUnit > 0;
                  const costPerUnit =
                    res.effectiveMaterialCost + res.stationFeeTotal;
                  return (
                    <tr
                      key={res.item.id}
                      className="hover:bg-slate-800/40 transition-colors"
                    >
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-3">
                          <ItemIcon
                            itemId={res.item.iconId}
                            alt={res.item.displayName}
                            size={36}
                          />
                          <div>
                            <div className="font-bold text-slate-100">
                              {res.item.displayName}
                            </div>
                            <div className="text-[11px] flex items-center gap-1.5 mt-0.5">
                              <span
                                className={
                                  res.isCityBonusActive
                                    ? "text-sky-300 font-semibold"
                                    : "text-amber-300"
                                }
                              >
                                Bonus: {res.item.bonusCity}
                              </span>
                              <span className="text-slate-500">•</span>
                              <span className="text-slate-400">
                                RRR {res.rrrPercent.toFixed(1)}%
                              </span>
                            </div>
                          </div>
                        </div>
                      </td>

                      <td className="py-3 px-3">
                        <div className="space-y-0.5">
                          {res.materials.map((m) => (
                            <div
                              key={m.itemId}
                              className="text-[11px] text-slate-300"
                            >
                              <span className="font-mono text-sky-300">
                                {m.quantityPerCraft}x
                              </span>{" "}
                              {m.label}{" "}
                              <span className="text-slate-500">
                                ({formatSilver(m.unitPrice)} @ {m.sourceCity})
                              </span>
                            </div>
                          ))}
                        </div>
                      </td>

                      <td className="py-3 px-3 text-right font-mono text-slate-200 font-semibold">
                        {res.hasMissingPrices ? "—" : formatSilver(costPerUnit)}
                      </td>

                      <td className="py-3 px-3">
                        <div className="font-mono font-semibold text-slate-100">
                          {res.sellUnitPrice > 0
                            ? formatSilver(res.sellUnitPrice)
                            : "—"}
                        </div>
                        <div className="text-[10px] text-emerald-300">
                          {res.sellCity}
                        </div>
                      </td>

                      <td className="py-3 px-3 text-right font-mono">
                        {res.hasMissingPrices ? (
                          <span className="text-slate-500">Data kurang</span>
                        ) : (
                          <>
                            <div
                              className={`font-extrabold ${
                                isProfit ? "text-emerald-400" : "text-rose-400"
                              }`}
                            >
                              {isProfit ? "+" : ""}
                              {formatSilver(res.netProfitPerUnit)}
                            </div>
                            {useFocus && res.silverPerFocus > 0 ? (
                              <div className="text-[10px] text-sky-300">
                                {formatSilver(res.silverPerFocus)} s/F
                              </div>
                            ) : null}
                          </>
                        )}
                      </td>

                      <td className="py-3 px-3 text-right font-mono">
                        {res.hasMissingPrices ? (
                          "—"
                        ) : (
                          <span
                            className={`font-bold ${
                              isProfit ? "text-emerald-300" : "text-rose-300"
                            }`}
                          >
                            {isProfit ? "+" : ""}
                            {formatCompactSilver(res.netProfitPerUnit * 500)}
                          </span>
                        )}
                      </td>

                      <td className="py-3 px-3 text-center text-[11px] text-slate-400">
                        {formatPriceAge(res.oldestPriceHours)}
                      </td>

                      <td className="py-3 px-4 text-right">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => onSelectForCalculator(res.item)}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-sky-500/15 hover:bg-sky-500/25 text-sky-300 border border-sky-500/30 font-semibold cursor-pointer"
                          >
                            <Calculator className="w-3.5 h-3.5" />
                            <span>Simulasi</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => onAddToShoppingList(res.item, 500)}
                            className="inline-flex items-center gap-1 px-2 py-1.5 rounded-lg bg-amber-500/15 hover:bg-amber-500/25 text-amber-300 border border-amber-500/30 font-semibold cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                            <span>500x</span>
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
