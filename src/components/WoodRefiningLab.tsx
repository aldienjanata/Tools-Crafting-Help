"use client";

import { useMemo, useState } from "react";
import { Calculator, Plus, Trees, TrendingUp } from "lucide-react";
import { formatPriceAge } from "@/lib/albion/calculator";
import type {
  CraftCalculationResult,
  Enchantment,
  ResolvedCraftItem,
  Tier,
} from "@/lib/albion/types";
import { formatCompactSilver, formatSilver } from "@/lib/format";
import { ItemIcon } from "./ItemIcon";

interface WoodRefiningLabProps {
  refiningResults: CraftCalculationResult[];
  useFocus: boolean;
  onSelectForCalculator: (item: ResolvedCraftItem) => void;
  onAddToShoppingList: (item: ResolvedCraftItem, qty: number) => void;
}

export function WoodRefiningLab({
  refiningResults,
  useFocus,
  onSelectForCalculator,
  onAddToShoppingList,
}: WoodRefiningLabProps) {
  const [tierFilter, setTierFilter] = useState<Tier | "all">("all");
  const [enchantFilter, setEnchantFilter] = useState<Enchantment | "all">("all");

  const filtered = useMemo(() => {
    return refiningResults
      .filter((r) => {
        if (tierFilter !== "all" && r.item.tier !== tierFilter) return false;
        if (enchantFilter !== "all" && r.item.enchantment !== enchantFilter)
          return false;
        return true;
      })
      .sort((a, b) => b.netProfitPerUnit - a.netProfitPerUnit);
  }, [refiningResults, tierFilter, enchantFilter]);

  return (
    <div className="space-y-5">
      {/* Intro Banner */}
      <div className="rounded-2xl border border-sky-500/30 bg-gradient-to-r from-sky-950/60 via-slate-900 to-emerald-950/40 p-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1.5 max-w-3xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-sky-300">
              <Trees className="w-4 h-4" />
              Spesialisasi Utama Kota Fort Sterling (+40% Wood Refining Bonus)
            </div>
            <h2 className="text-lg font-extrabold text-white">
              Refining Kayu (Logs → Planks) Tanpa Perlu Gather Sendiri
            </h2>
            <p className="text-xs text-slate-300 leading-relaxed">
              Karena kamu tinggal di Fort Sterling dan punya banyak silver +
              Premium, <strong>Refining Planks</strong> adalah jalur paling aman
              untuk mulai. Bonus +40% FS menghasilkan{" "}
              <strong className="text-emerald-300">36.7% RRR tanpa Focus</strong>{" "}
              dan{" "}
              <strong className="text-sky-300">53.9% RRR pakai Focus</strong>!
              Tips pro: ubah pengaturan <em>&ldquo;Beli di: Royal Termurah&rdquo;</em>{" "}
              di panel atas untuk melihat peluang beli Logs murah di Lymhurst lalu
              refine di Fort Sterling.
            </p>
          </div>
          <div className="rounded-xl bg-slate-950/80 border border-slate-800 p-3.5 text-xs space-y-1 shrink-0">
            <div className="text-slate-400 font-semibold">Rasio Kayu → Plank:</div>
            <div className="text-slate-200 font-mono">T4: 2 Pine Logs + 1 T3 Plank</div>
            <div className="text-slate-200 font-mono">T5: 3 Cedar Logs + 1 T4 Plank</div>
            <div className="text-slate-200 font-mono">T6: 4 Bloodoak + 1 T5 Plank</div>
            <div className="text-slate-200 font-mono">T7/8: 5 Logs + 1 Prev Plank</div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-800 bg-slate-900/70 p-4">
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
                {t === "all" ? "Semua Tier" : `T${t}`}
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
                {e === "all" ? "Semua .X" : `.${e}`}
              </button>
            ))}
          </div>
        </div>

        <div className="text-xs text-slate-400 flex items-center gap-1.5">
          <TrendingUp className="w-4 h-4 text-emerald-400" />
          <span>
            Disarankan untuk pemula: mulai dari{" "}
            <strong className="text-slate-200">T4.0 / T4.1 / T5.1</strong> untuk
            naikkan spec dulu, baru bakar Focus di{" "}
            <strong className="text-sky-300">T6.2 / T7.1 / T8</strong>!
          </span>
        </div>
      </div>

      {/* Table */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900/75 overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-800 bg-slate-950/70 text-[11px] uppercase tracking-wider text-slate-400">
                <th className="py-3 px-4">Plank Output</th>
                <th className="py-3 px-3">Resep Bahan &amp; Kota Beli</th>
                <th className="py-3 px-3 text-right">Biaya Bersih / Plank</th>
                <th className="py-3 px-3">Jual Terbaik</th>
                <th className="py-3 px-3 text-right">Profit / Plank</th>
                <th className="py-3 px-3 text-right">Profit 500x</th>
                <th className="py-3 px-3 text-center">Data</th>
                <th className="py-3 px-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/70 text-xs">
              {filtered.map((res) => {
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
                          <div className="text-[11px] text-sky-300">
                            RRR {res.rrrPercent.toFixed(1)}%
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
                          title="Tambah 500x Plank ke Daftar Belanja"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <span>500x</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
