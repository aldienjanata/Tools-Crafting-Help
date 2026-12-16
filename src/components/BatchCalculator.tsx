"use client";

import { useMemo, useState } from "react";
import {
  AlertTriangle,
  BookOpen,
  Calculator,
  CheckCircle2,
  Coins,
  Info,
  PlusCircle,
  RotateCcw,
  Sparkles,
  TrendingDown,
  TrendingUp,
} from "lucide-react";
import { calculateCraftingProfit } from "@/lib/albion/calculator";
import { ALBION_ECONOMY, CATEGORY_LABELS } from "@/lib/albion/constants";
import type {
  CraftingOptions,
  PriceMap,
  ResolvedCraftItem,
} from "@/lib/albion/types";
import { formatCompactSilver, formatSilver } from "@/lib/format";
import { ItemIcon } from "./ItemIcon";

interface BatchCalculatorProps {
  catalog: ResolvedCraftItem[];
  selectedItem: ResolvedCraftItem;
  onSelectItem: (item: ResolvedCraftItem) => void;
  priceMap: PriceMap;
  options: CraftingOptions;
  onOptionsChange: (updater: (prev: CraftingOptions) => CraftingOptions) => void;
  onAddToShoppingList: (item: ResolvedCraftItem, qty: number) => void;
}

export function BatchCalculator({
  catalog,
  selectedItem,
  onSelectItem,
  priceMap,
  options,
  onOptionsChange,
  onAddToShoppingList,
}: BatchCalculatorProps) {
  const [batchQty, setBatchQty] = useState<number>(20);
  const [manualMatPrices, setManualMatPrices] = useState<
    Record<string, number>
  >({});
  const [manualSellPrice, setManualSellPrice] = useState<number | undefined>(
    undefined
  );
  const [addedToast, setAddedToast] = useState(false);

  const handleSelectItemId = (id: string) => {
    const found = catalog.find((i) => i.id === id);
    if (found) {
      onSelectItem(found);
      setManualMatPrices({});
      setManualSellPrice(undefined);
    }
  };

  const result = useMemo(() => {
    return calculateCraftingProfit(
      selectedItem,
      priceMap,
      { ...options, quantity: batchQty },
      {
        materialPrices: manualMatPrices,
        sellPrice: manualSellPrice,
      }
    );
  }, [selectedItem, priceMap, options, batchQty, manualMatPrices, manualSellPrice]);

  const returnedSilverValue =
    result.upfrontMaterialSilver - result.effectiveMaterialCost;
  const totalNetCapital = result.effectiveMaterialCost + result.stationFeeTotal;
  const isProfitable = result.netProfitTotal > 0;

  const groupedCatalog = useMemo(() => {
    const map = new Map<string, ResolvedCraftItem[]>();
    for (const item of catalog) {
      const label = CATEGORY_LABELS[item.category];
      if (!map.has(label)) map.set(label, []);
      map.get(label)!.push(item);
    }
    return Array.from(map.entries());
  }, [catalog]);

  const handleAddPlan = () => {
    onAddToShoppingList(selectedItem, batchQty);
    setAddedToast(true);
    setTimeout(() => setAddedToast(false), 2000);
  };

  const hasAnyOverride =
    Object.keys(manualMatPrices).length > 0 || manualSellPrice !== undefined;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5">
      {/* Left Column: Inputs & Editable Market Prices */}
      <div className="lg:col-span-7 space-y-4 sm:space-y-5">
        <div className="rounded-2xl border border-slate-800 bg-slate-900/75 p-4 sm:p-5 space-y-4">
          <div className="flex items-start gap-3">
            <ItemIcon
              itemId={selectedItem.iconId}
              alt={selectedItem.displayName}
              size={50}
            />
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className="text-base sm:text-lg font-bold text-white">
                  {selectedItem.displayName}
                </h2>
                {result.isCityBonusActive ? (
                  <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-sky-500/15 text-sky-300 border border-sky-500/30">
                    Bonus {options.craftCity} +{result.activeLocalBonusPercent}%
                  </span>
                ) : (
                  <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/30">
                    Kota Bonus Item Ini: {selectedItem.bonusCity} (+{selectedItem.bonusPercent}%)
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-400 mt-1">
                Station: <strong className="text-slate-200">{selectedItem.station}</strong>{" "}
                • Jual ideal: <span className="text-amber-300">{selectedItem.bestMarketsHint}</span>
              </p>
            </div>
          </div>

          {!result.isCityBonusActive ? (
            <div className="rounded-xl bg-amber-500/10 border border-amber-500/25 px-3.5 py-2.5 text-xs text-amber-200 flex items-start justify-between gap-2">
              <div className="flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>
                  Saat ini Kota Craft disetel ke <strong>{options.craftCity}</strong> (bonus lokal 0% untuk item ini). Pindah ke{" "}
                  <strong>{selectedItem.bonusCity}</strong> untuk dapat tambahan{" "}
                  <strong>+{selectedItem.bonusPercent}% bonus</strong>!
                </span>
              </div>
              <button
                type="button"
                onClick={() =>
                  onOptionsChange((prev) => ({
                    ...prev,
                    craftCity: selectedItem.bonusCity,
                  }))
                }
                className="px-2.5 py-1 rounded-lg bg-amber-500 text-slate-950 font-bold text-[11px] shrink-0 cursor-pointer hover:bg-amber-400"
              >
                Pindah ke {selectedItem.bonusCity}
              </button>
            </div>
          ) : null}

          <div className="rounded-xl bg-sky-500/10 border border-sky-500/20 px-3.5 py-2.5 text-xs text-sky-100 flex items-start gap-2">
            <Info className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
            <span>{selectedItem.tipId}</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                Pilih Item / Bahan Refining
              </label>
              <select
                value={selectedItem.id}
                onChange={(e) => handleSelectItemId(e.target.value)}
                className="w-full rounded-xl bg-slate-950 border border-slate-700 px-3 py-2.5 text-xs font-semibold text-slate-100 focus:outline-none focus:border-sky-500"
              >
                {groupedCatalog.map(([groupName, items]) => (
                  <optgroup key={groupName} label={groupName} className="bg-slate-900">
                    {items.map((it) => (
                      <option key={it.id} value={it.id} className="bg-slate-900">
                        {it.displayName} ({it.bonusCity})
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                Jumlah Craft (Batch)
              </label>
              <div className="flex flex-wrap items-center gap-2">
                <input
                  type="number"
                  min={1}
                  max={10000}
                  value={batchQty}
                  onChange={(e) =>
                    setBatchQty(Math.max(1, Number(e.target.value) || 1))
                  }
                  className="w-24 rounded-xl bg-slate-950 border border-slate-700 px-3 py-2 text-sm font-mono font-bold text-amber-300 focus:outline-none focus:border-amber-500"
                />
                <div className="flex flex-wrap gap-1">
                  {[1, 10, 30, 50, 100].map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setBatchQty(preset)}
                      className={`px-2.5 py-2 rounded-lg text-xs font-semibold cursor-pointer ${
                        batchQty === preset
                          ? "bg-amber-500 text-slate-950"
                          : "bg-slate-800 text-slate-300 hover:bg-slate-700"
                      }`}
                    >
                      {preset}x
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="pt-2 border-t border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div className="text-xs font-semibold text-slate-200">
                Estimasi Spec Level: {options.focusSpecLevel}/100
              </div>
              <div className="text-[11px] text-slate-400">
                Makin tinggi spec, biaya Focus per item makin irit.
              </div>
            </div>
            <div className="flex items-center gap-3 sm:w-56">
              <input
                type="range"
                min={0}
                max={100}
                value={options.focusSpecLevel}
                onChange={(e) =>
                  onOptionsChange((prev) => ({
                    ...prev,
                    focusSpecLevel: Number(e.target.value),
                  }))
                }
                className="w-full accent-sky-400 cursor-pointer"
              />
              <span className="text-xs font-mono font-bold text-sky-300 w-8 text-right">
                {options.focusSpecLevel}
              </span>
            </div>
          </div>
        </div>

        {/* Editable Material & Sell Prices */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/75 p-4 sm:p-5 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Coins className="w-4 h-4 text-amber-400" />
                Harga Bahan &amp; Jual (Bisa Edit Manual)
              </h3>
              <p className="text-xs text-slate-400">
                Terisi otomatis dari AODP. Ketik langsung jika harga in-game berbeda.
              </p>
            </div>
            {hasAnyOverride ? (
              <button
                type="button"
                onClick={() => {
                  setManualMatPrices({});
                  setManualSellPrice(undefined);
                }}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 cursor-pointer shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset Live
              </button>
            ) : null}
          </div>

          <div className="space-y-3">
            {result.materials.map((mat) => (
              <div
                key={mat.itemId}
                className="rounded-xl bg-slate-950/75 border border-slate-800 p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3">
                  <ItemIcon itemId={mat.itemId} alt={mat.label} size={38} />
                  <div>
                    <div className="text-xs font-bold text-slate-100">
                      {mat.label}{" "}
                      <span className="text-sky-300 font-mono">
                        ({mat.quantityPerCraft}x/craft)
                      </span>
                    </div>
                    <div className="text-[11px] text-slate-400">
                      Beli awal:{" "}
                      <strong className="text-slate-200">
                        {formatSilver(mat.upfrontQuantityTotal)}
                      </strong>{" "}
                      • Terpakai:{" "}
                      <strong className="text-emerald-300">
                        {mat.effectiveQuantityTotal.toFixed(1)}
                      </strong>{" "}
                      <span className="text-slate-500">({mat.sourceCity})</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-2">
                  <span className="text-[11px] text-slate-400">Harga/pcs:</span>
                  <input
                    type="number"
                    min={0}
                    value={manualMatPrices[mat.itemId] ?? mat.unitPrice}
                    onChange={(e) => {
                      const val = Math.max(0, Number(e.target.value) || 0);
                      setManualMatPrices((prev) => ({
                        ...prev,
                        [mat.itemId]: val,
                      }));
                    }}
                    className="w-32 sm:w-28 text-right rounded-lg bg-slate-900 border border-slate-700 px-2.5 py-2 text-xs font-mono font-bold text-amber-300 focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>
            ))}

            <div className="rounded-xl bg-emerald-950/20 border border-emerald-500/25 p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <ItemIcon
                  itemId={selectedItem.iconId}
                  alt={selectedItem.displayName}
                  size={38}
                />
                <div>
                  <div className="text-xs font-bold text-emerald-200">
                    Harga Jual {selectedItem.displayName}
                  </div>
                  <div className="text-[11px] text-slate-400">
                    Target:{" "}
                    <strong className="text-emerald-300">
                      {result.sellCity}
                    </strong>{" "}
                    • {batchQty} pcs
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-2">
                <span className="text-[11px] text-slate-400">Harga Jual/pcs:</span>
                <input
                  type="number"
                  min={0}
                  value={manualSellPrice ?? result.sellUnitPrice}
                  onChange={(e) => {
                    const val = Math.max(0, Number(e.target.value) || 0);
                    setManualSellPrice(val);
                  }}
                  className="w-32 sm:w-28 text-right rounded-lg bg-slate-900 border border-emerald-500/40 px-2.5 py-2 text-xs font-mono font-bold text-emerald-300 focus:outline-none focus:border-emerald-400"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Column: Profit & RRR Breakdown */}
      <div className="lg:col-span-5 space-y-4 sm:space-y-5">
        <div
          className={`rounded-2xl border p-4 sm:p-5 shadow-xl ${
            isProfitable
              ? "border-emerald-500/40 bg-gradient-to-br from-emerald-950/50 via-slate-900 to-slate-950"
              : "border-rose-500/40 bg-gradient-to-br from-rose-950/40 via-slate-900 to-slate-950"
          }`}
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
              <Calculator className="w-4 h-4 text-amber-400" />
              Hasil Simulasi ({batchQty}x)
            </span>
            <span
              className={`inline-flex items-center gap-1 text-xs font-bold px-2.5 py-0.5 rounded-full ${
                isProfitable
                  ? "bg-emerald-500/20 text-emerald-300"
                  : "bg-rose-500/20 text-rose-300"
              }`}
            >
              {isProfitable ? (
                <TrendingUp className="w-3.5 h-3.5" />
              ) : (
                <TrendingDown className="w-3.5 h-3.5" />
              )}
              {isProfitable ? "UNTUNG" : "RUGI"}
            </span>
          </div>

          <div className="text-2xl sm:text-3xl font-extrabold font-mono tracking-tight text-white">
            {isProfitable ? "+" : ""}
            {formatSilver(result.netProfitTotal)}{" "}
            <span className="text-sm font-normal text-slate-400">Silver</span>
          </div>

          <div className="grid grid-cols-3 gap-2 mt-4 pt-4 border-t border-slate-800/80 text-xs">
            <div>
              <div className="text-slate-400 text-[11px]">Profit / Item</div>
              <div
                className={`font-mono font-bold ${
                  isProfitable ? "text-emerald-300" : "text-rose-300"
                }`}
              >
                {isProfitable ? "+" : ""}
                {formatSilver(result.netProfitPerUnit)}
              </div>
            </div>
            <div>
              <div className="text-slate-400 text-[11px]">ROI Modal</div>
              <div className="font-mono font-bold text-amber-300">
                {result.roiPercent.toFixed(1)}%
              </div>
            </div>
            <div>
              <div className="text-slate-400 text-[11px]">Margin Jual</div>
              <div className="font-mono font-bold text-sky-300">
                {result.profitMarginPercent.toFixed(1)}%
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={handleAddPlan}
            className="mt-4 w-full py-3 px-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-lg shadow-amber-500/15"
          >
            {addedToast ? (
              <>
                <CheckCircle2 className="w-4 h-4" />
                Ditambahkan ke Daftar Belanja!
              </>
            ) : (
              <>
                <PlusCircle className="w-4 h-4" />
                Masukkan {batchQty}x ke Daftar Belanja Bahan
              </>
            )}
          </button>
        </div>

        {/* RRR Explanation Card */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/75 p-4 sm:p-5 space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-sky-300 flex items-center gap-1.5">
            <Sparkles className="w-4 h-4" />
            Rincian Resource Return Rate (RRR)
          </h3>
          <div className="text-xs text-slate-300 space-y-1.5">
            <div className="flex justify-between">
              <span className="text-slate-400">Bonus Dasar Kota</span>
              <span className="font-mono">+{ALBION_ECONOMY.ROYAL_CITY_BASE_BONUS}%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">
                Bonus Spesialis ({options.craftCity})
              </span>
              <span
                className={`font-mono ${
                  result.isCityBonusActive ? "text-sky-300" : "text-slate-500"
                }`}
              >
                +{result.activeLocalBonusPercent}%
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Bonus Focus</span>
              <span className="font-mono text-sky-300">
                +{options.useFocus ? ALBION_ECONOMY.FOCUS_BONUS : 0}%
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Daily Bonus</span>
              <span className="font-mono">+{options.dailyBonusPercent}%</span>
            </div>
            <div className="flex justify-between pt-2 border-t border-slate-800 font-bold text-white">
              <span>
                Total Bonus {result.totalProductionBonus}% → RRR
              </span>
              <span className="font-mono text-emerald-400">
                {result.rrrPercent.toFixed(2)}%
              </span>
            </div>
          </div>
          <p className="text-[11px] text-slate-400 leading-relaxed bg-slate-950/70 rounded-xl p-2.5 border border-slate-800">
            Dari bahan awal senilai{" "}
            <strong className="text-slate-200">
              {formatSilver(result.upfrontMaterialSilver)}
            </strong>
            , bahan senilai{" "}
            <strong className="text-emerald-300">
              {formatSilver(returnedSilverValue)}
            </strong>{" "}
            otomatis balik ke tasmu!
          </p>
        </div>

        {/* Financial Ledger Card */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/75 p-4 sm:p-5 space-y-2.5 text-xs">
          <h3 className="text-xs font-bold uppercase tracking-wider text-amber-300 flex items-center gap-1.5 mb-1">
            <BookOpen className="w-4 h-4" />
            Rincian Modal &amp; Pendapatan
          </h3>
          <div className="flex justify-between text-slate-300">
            <span>Modal Awal Beli Bahan</span>
            <span className="font-mono">
              {formatSilver(result.upfrontMaterialSilver)}
            </span>
          </div>
          <div className="flex justify-between text-emerald-300">
            <span>Nilai Bahan Balik (RRR)</span>
            <span className="font-mono">
              -{formatSilver(returnedSilverValue)}
            </span>
          </div>
          <div className="flex justify-between text-slate-200 font-semibold">
            <span>Biaya Bahan Bersih</span>
            <span className="font-mono">
              {formatSilver(result.effectiveMaterialCost)}
            </span>
          </div>
          <div className="flex justify-between text-slate-300">
            <span>
              Biaya Station ({options.stationFeePer100Nutrition}/100 nut.)
            </span>
            <span className="font-mono">{formatSilver(result.stationFeeTotal)}</span>
          </div>
          <div className="flex justify-between font-bold text-white pt-1.5 border-t border-slate-800">
            <span>Total Biaya Produksi Bersih</span>
            <span className="font-mono">{formatSilver(totalNetCapital)}</span>
          </div>

          <div className="pt-2 border-t border-slate-800 space-y-1.5">
            <div className="flex justify-between text-slate-300">
              <span>Pendapatan Kotor ({result.sellCity})</span>
              <span className="font-mono">
                {formatSilver(result.grossRevenueTotal)}
              </span>
            </div>
            <div className="flex justify-between text-rose-300">
              <span>
                Tax ({result.marketTaxPercent}%) + Setup ({result.setupFeePercent}%)
              </span>
              <span className="font-mono">
                -{formatSilver(result.totalMarketFees)}
              </span>
            </div>
            {options.includeJournals && result.journalFilledCount > 0 ? (
              <div className="flex justify-between text-emerald-300">
                <span>
                  Bonus {result.journalFilledCount.toFixed(1)}x Full Journal
                </span>
                <span className="font-mono">
                  +{formatSilver(result.journalBonusTotal)}
                </span>
              </div>
            ) : null}
          </div>

          {options.useFocus ? (
            <div className="pt-2 border-t border-slate-800 flex justify-between text-sky-300 font-semibold">
              <span>
                Est. Focus ({formatSilver(result.totalFocusUsed)})
              </span>
              <span className="font-mono">
                {formatSilver(result.silverPerFocus)} Silver/Focus
              </span>
            </div>
          ) : null}

          <div className="text-[11px] text-slate-500 pt-1">
            Siapkan modal awal sekitar{" "}
            <strong className="text-slate-300">
              {formatCompactSilver(
                result.upfrontMaterialSilver + result.stationFeeTotal
              )}
            </strong>{" "}
            Silver di tas untuk beli bahan sekaligus.
          </div>
        </div>
      </div>
    </div>
  );
}
