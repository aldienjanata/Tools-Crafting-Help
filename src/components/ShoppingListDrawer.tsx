"use client";

import { useMemo, useState } from "react";
import {
  Check,
  Copy,
  ShoppingCart,
  Trash2,
  X,
} from "lucide-react";
import { calculateCraftingProfit } from "@/lib/albion/calculator";
import { JOURNAL_NAMES } from "@/lib/albion/constants";
import type {
  CraftingOptions,
  PriceMap,
  ShoppingPlanEntry,
} from "@/lib/albion/types";
import { formatCompactSilver, formatSilver } from "@/lib/format";
import { ItemIcon } from "./ItemIcon";

interface ShoppingListDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  entries: ShoppingPlanEntry[];
  priceMap: PriceMap;
  globalOptions: CraftingOptions;
  onUpdateQty: (id: string, qty: number) => void;
  onRemoveEntry: (id: string) => void;
  onClearAll: () => void;
}

export function ShoppingListDrawer({
  isOpen,
  onClose,
  entries,
  priceMap,
  globalOptions,
  onUpdateQty,
  onRemoveEntry,
  onClearAll,
}: ShoppingListDrawerProps) {
  const [copied, setCopied] = useState(false);

  const summary = useMemo(() => {
    const materialMap = new Map<
      string,
      {
        itemId: string;
        label: string;
        upfrontQty: number;
        effectiveQty: number;
        unitPrice: number;
        sourceCity: string;
        upfrontSilver: number;
      }
    >();

    const journalMap = new Map<
      string,
      { itemId: string; label: string; count: number }
    >();

    let totalUpfrontCapital = 0;
    let totalStationFee = 0;
    let totalNetProfit = 0;

    const itemBreakdowns = [];
    for (const entry of entries) {
      const calc = calculateCraftingProfit(entry.item, priceMap, {
        ...globalOptions,
        quantity: entry.quantity,
      });

      totalUpfrontCapital += calc.upfrontMaterialSilver;
      totalStationFee += calc.stationFeeTotal;
      totalNetProfit += calc.netProfitTotal;

      for (const mat of calc.materials) {
        const existing = materialMap.get(mat.itemId);
        if (existing) {
          existing.upfrontQty += mat.upfrontQuantityTotal;
          existing.effectiveQty += mat.effectiveQuantityTotal;
          existing.upfrontSilver += mat.upfrontCapitalTotal;
        } else {
          materialMap.set(mat.itemId, {
            itemId: mat.itemId,
            label: mat.label,
            upfrontQty: mat.upfrontQuantityTotal,
            effectiveQty: mat.effectiveQuantityTotal,
            unitPrice: mat.unitPrice,
            sourceCity: mat.sourceCity,
            upfrontSilver: mat.upfrontCapitalTotal,
          });
        }
      }

      if (
        globalOptions.includeJournals &&
        entry.item.emptyJournalId &&
        entry.item.journalType &&
        calc.journalFilledCount > 0
      ) {
        const jId = entry.item.emptyJournalId;
        const jName = `T${entry.item.tier} ${
          JOURNAL_NAMES[entry.item.journalType] || "Journal"
        } (Empty)`;
        const existingJ = journalMap.get(jId);
        const neededCount = Math.ceil(calc.journalFilledCount);
        if (existingJ) {
          existingJ.count += neededCount;
        } else {
          journalMap.set(jId, { itemId: jId, label: jName, count: neededCount });
        }
      }

      itemBreakdowns.push({ entry, calc });
    }

    return {
      itemBreakdowns,
      materials: Array.from(materialMap.values()),
      journals: Array.from(journalMap.values()),
      totalUpfrontCapital,
      totalStationFee,
      totalNetProfit,
    };
  }, [entries, priceMap, globalOptions]);

  const handleCopy = async () => {
    const lines: string[] = [
      `=== DAFTAR BELANJA CRAFTING (${globalOptions.craftCity.toUpperCase()}) ===`,
      ...summary.itemBreakdowns.map(
        ({ entry, calc }) =>
          `- Craft ${entry.quantity}x ${entry.item.displayName} (Jual di ${calc.sellCity}, est. profit ${formatSilver(calc.netProfitTotal)} Silver)`
      ),
      "",
      "=== BAHAN YANG HARUS DI-BUY ORDER ===",
      ...summary.materials.map(
        (m) =>
          `- ${formatSilver(m.upfrontQty)}x ${m.label} @ ~${formatSilver(m.unitPrice)} (${m.sourceCity})`
      ),
    ];

    if (summary.journals.length > 0) {
      lines.push("", "=== EMPTY JOURNAL ===");
      for (const j of summary.journals) {
        lines.push(`- ${j.count}x ${j.label}`);
      }
    }

    lines.push(
      "",
      `Total Modal Awal (Bahan + Station): ${formatSilver(
        summary.totalUpfrontCapital + summary.totalStationFee
      )} Silver`,
      `Estimasi Profit Bersih: ${formatSilver(summary.totalNetProfit)} Silver`
    );

    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard restrictions
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-sm">
      <div className="w-full max-w-lg bg-slate-950 border-l border-slate-800 h-full flex flex-col shadow-2xl">
        {/* Header */}
        <div className="px-5 py-4 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingCart className="w-5 h-5 text-amber-400" />
            <div>
              <h2 className="text-sm font-bold text-white">
                Daftar Belanja Bahan ({entries.length} rencana)
              </h2>
              <p className="text-[11px] text-slate-400">
                Gabungan kebutuhan Buy Order &amp; estimasi modal awal
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-5">
          {entries.length === 0 ? (
            <div className="text-center py-14 space-y-2 text-slate-400 text-xs">
              <ShoppingCart className="w-10 h-10 mx-auto text-slate-700" />
              <p className="font-semibold text-slate-300">
                Daftar belanja masih kosong
              </p>
              <p>
                Klik tombol <strong>+ 10x</strong> di tabel peluang atau{" "}
                <strong>Masukkan ke Daftar Belanja</strong> di Kalkulator.
              </p>
            </div>
          ) : (
            <>
              {/* Planned Craft List */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-300 uppercase tracking-wider">
                    Rencana Craft
                  </span>
                  <button
                    type="button"
                    onClick={onClearAll}
                    className="text-rose-400 hover:text-rose-300 text-[11px] font-semibold cursor-pointer"
                  >
                    Kosongkan Semua
                  </button>
                </div>

                {summary.itemBreakdowns.map(({ entry, calc }) => (
                  <div
                    key={entry.id}
                    className="rounded-xl bg-slate-900/90 border border-slate-800 p-3 flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <ItemIcon
                        itemId={entry.item.iconId}
                        alt={entry.item.displayName}
                        size={36}
                      />
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-white truncate">
                          {entry.item.displayName}
                        </div>
                        <div className="text-[11px] text-slate-400">
                          Jual: {calc.sellCity} • Est:{" "}
                          <span
                            className={
                              calc.netProfitTotal >= 0
                                ? "text-emerald-400 font-semibold"
                                : "text-rose-400 font-semibold"
                            }
                          >
                            {calc.netProfitTotal >= 0 ? "+" : ""}
                            {formatCompactSilver(calc.netProfitTotal)}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <input
                        type="number"
                        min={1}
                        max={10000}
                        value={entry.quantity}
                        onChange={(e) =>
                          onUpdateQty(
                            entry.id,
                            Math.max(1, Number(e.target.value) || 1)
                          )
                        }
                        className="w-16 text-right rounded-lg bg-slate-950 border border-slate-700 px-2 py-1 text-xs font-mono text-amber-300"
                      />
                      <button
                        type="button"
                        onClick={() => onRemoveEntry(entry.id)}
                        className="p-1.5 rounded-lg text-slate-500 hover:text-rose-400 hover:bg-slate-800 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Aggregated Materials */}
              <div className="space-y-2.5">
                <h3 className="text-xs font-bold text-sky-300 uppercase tracking-wider">
                  Total Bahan yang Harus Dibeli (Buy Order)
                </h3>
                <div className="rounded-xl bg-slate-900/90 border border-slate-800 divide-y divide-slate-800/70">
                  {summary.materials.map((m) => (
                    <div
                      key={m.itemId}
                      className="p-3 flex items-center justify-between gap-3 text-xs"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <ItemIcon itemId={m.itemId} alt={m.label} size={32} />
                        <div className="min-w-0">
                          <div className="font-semibold text-slate-100 truncate">
                            {m.label}
                          </div>
                          <div className="text-[11px] text-slate-400">
                            Beli di {m.sourceCity} (@ ~{formatSilver(m.unitPrice)})
                          </div>
                        </div>
                      </div>
                      <div className="text-right shrink-0 font-mono">
                        <div className="font-bold text-amber-300">
                          {formatSilver(m.upfrontQty)} pcs
                        </div>
                        <div className="text-[10px] text-slate-400">
                          {formatCompactSilver(m.upfrontSilver)} Silver
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Journals */}
              {summary.journals.length > 0 ? (
                <div className="space-y-2">
                  <h3 className="text-xs font-bold text-emerald-300 uppercase tracking-wider">
                    Empty Journal yang Dibutuhkan
                  </h3>
                  <div className="rounded-xl bg-slate-900/90 border border-slate-800 divide-y divide-slate-800/70">
                    {summary.journals.map((j) => (
                      <div
                        key={j.itemId}
                        className="p-3 flex items-center justify-between text-xs"
                      >
                        <div className="flex items-center gap-2.5">
                          <ItemIcon itemId={j.itemId} alt={j.label} size={30} />
                          <span className="font-semibold text-slate-200">
                            {j.label}
                          </span>
                        </div>
                        <span className="font-mono font-bold text-emerald-300">
                          {j.count} pcs
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ) : null}
            </>
          )}
        </div>

        {/* Footer Totals */}
        {entries.length > 0 ? (
          <div className="p-5 border-t border-slate-800 bg-slate-900/90 space-y-3">
            <div className="space-y-1 text-xs">
              <div className="flex justify-between text-slate-300">
                <span>Total Modal Awal (Bahan + Station)</span>
                <span className="font-mono font-bold text-white">
                  {formatSilver(
                    summary.totalUpfrontCapital + summary.totalStationFee
                  )}{" "}
                  Silver
                </span>
              </div>
              <div className="flex justify-between text-slate-300">
                <span>Estimasi Profit Bersih (setelah RRR &amp; Tax)</span>
                <span
                  className={`font-mono font-extrabold ${
                    summary.totalNetProfit >= 0
                      ? "text-emerald-400"
                      : "text-rose-400"
                  }`}
                >
                  {summary.totalNetProfit >= 0 ? "+" : ""}
                  {formatSilver(summary.totalNetProfit)} Silver
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCopy}
              className="w-full py-2.5 px-4 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-xs flex items-center justify-center gap-2 cursor-pointer transition-colors"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4" />
                  Tersalin ke Clipboard!
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  Copy Daftar Belanja
                </>
              )}
            </button>
          </div>
        ) : null}
      </div>
    </div>
  );
}
