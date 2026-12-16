"use client";

import { useMemo, useState } from "react";
import {
  AlertTriangle,
  ArrowUpDown,
  Calculator,
  Filter,
  Flame,
  Plus,
  Search,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { CATEGORY_LABELS } from "@/lib/albion/constants";
import { formatPriceAge } from "@/lib/albion/calculator";
import type {
  CraftCalculationResult,
  CraftingCategory,
  Enchantment,
  ResolvedCraftItem,
  Tier,
} from "@/lib/albion/types";
import { formatCompactSilver, formatSilver } from "@/lib/format";
import { ItemIcon } from "./ItemIcon";

interface OpportunityFinderProps {
  results: CraftCalculationResult[];
  useFocus: boolean;
  isLoadingPrices: boolean;
  onSelectForCalculator: (item: ResolvedCraftItem) => void;
  onAddToShoppingList: (item: ResolvedCraftItem, qty: number) => void;
}

type SortKey = "profit" | "margin" | "roi" | "silverPerFocus" | "liquidity";

const FILTER_CATEGORIES: Array<{ id: "all" | "fs_only" | CraftingCategory; label: string }> = [
  { id: "fs_only", label: "Bonus Fort Sterling (+15%)" },
  { id: "all", label: "Semua Item" },
  { id: "cloth_robe", label: "Cloth Robes" },
  { id: "plate_helmet", label: "Plate Helmets" },
  { id: "spear", label: "Spears" },
  { id: "hammer", label: "Hammers" },
  { id: "holy_staff", label: "Holy Staffs" },
  { id: "bag_cape", label: "Bags & Capes" },
];

export function OpportunityFinder({
  results,
  useFocus,
  isLoadingPrices,
  onSelectForCalculator,
  onAddToShoppingList,
}: OpportunityFinderProps) {
  const [categoryFilter, setCategoryFilter] = useState<
    "all" | "fs_only" | CraftingCategory
  >("fs_only");
  const [tierFilter, setTierFilter] = useState<Tier | "all">("all");
  const [enchantFilter, setEnchantFilter] = useState<Enchantment | "all">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [hideMissing, setHideMissing] = useState(true);
  const [onlyProfitable, setOnlyProfitable] = useState(false);
  const [sortBy, setSortBy] = useState<SortKey>("profit");

  const filtered = useMemo(() => {
    return results
      .filter((r) => {
        if (categoryFilter === "fs_only" && !r.item.isFortSterlingBonus) {
          return false;
        }
        if (
          categoryFilter !== "all" &&
          categoryFilter !== "fs_only" &&
          r.item.category !== categoryFilter
        ) {
          return false;
        }
        if (tierFilter !== "all" && r.item.tier !== tierFilter) return false;
        if (enchantFilter !== "all" && r.item.enchantment !== enchantFilter)
          return false;
        if (hideMissing && (r.hasMissingPrices || r.sellUnitPrice <= 0))
          return false;
        if (onlyProfitable && r.netProfitPerUnit <= 0) return false;
        if (searchQuery.trim()) {
          const q = searchQuery.trim().toLowerCase();
          if (
            !r.item.displayName.toLowerCase().includes(q) &&
            !r.item.id.toLowerCase().includes(q) &&
            !r.sellCity.toLowerCase().includes(q)
          ) {
            return false;
          }
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === "profit") return b.netProfitPerUnit - a.netProfitPerUnit;
        if (sortBy === "margin")
          return b.profitMarginPercent - a.profitMarginPercent;
        if (sortBy === "roi") return b.roiPercent - a.roiPercent;
        if (sortBy === "silverPerFocus")
          return b.silverPerFocus - a.silverPerFocus;
        return b.item.liquidity - a.item.liquidity;
      });
  }, [
    results,
    categoryFilter,
    tierFilter,
    enchantFilter,
    hideMissing,
    onlyProfitable,
    searchQuery,
    sortBy,
  ]);

  const validResults = useMemo(
    () => results.filter((r) => !r.hasMissingPrices && r.sellUnitPrice > 0),
    [results]
  );

  const topProfit = useMemo(
    () =>
      [...validResults].sort(
        (a, b) => b.netProfitPerUnit - a.netProfitPerUnit
      )[0],
    [validResults]
  );

  const topRoi = useMemo(
    () =>
      [...validResults]
        .filter((r) => r.netProfitPerUnit > 0)
        .sort((a, b) => b.roiPercent - a.roiPercent)[0],
    [validResults]
  );

  const topFocus = useMemo(
    () =>
      [...validResults]
        .filter((r) => r.silverPerFocus > 0)
        .sort((a, b) => b.silverPerFocus - a.silverPerFocus)[0],
    [validResults]
  );

  const getCityBadgeStyle = (city: string) => {
    if (city === "Fort Sterling") {
      return "bg-sky-500/15 text-sky-300 border-sky-500/30";
    }
    if (city === "Black Market" || city === "Caerleon") {
      return "bg-rose-500/15 text-rose-300 border-rose-500/30";
    }
    return "bg-emerald-500/15 text-emerald-300 border-emerald-500/30";
  };

  return (
    <div className="space-y-5">
      {/* Top KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="rounded-2xl border border-emerald-500/25 bg-gradient-to-br from-emerald-950/40 to-slate-900/90 p-4">
          <div className="flex items-center justify-between text-xs text-emerald-300 font-semibold mb-2">
            <span className="flex items-center gap-1.5">
              <TrendingUp className="w-4 h-4" />
              Profit Tertinggi / Item
            </span>
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30">
              Live Market
            </span>
          </div>
          {topProfit ? (
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <ItemIcon
                  itemId={topProfit.item.iconId}
                  alt={topProfit.item.displayName}
                  size={44}
                />
                <div className="min-w-0">
                  <div className="font-bold text-sm text-white truncate">
                    {topProfit.item.displayName}
                  </div>
                  <div className="text-xs text-slate-400 truncate">
                    Jual di {topProfit.sellCity}
                  </div>
                </div>
              </div>
              <div className="text-right shrink-0">
                <div className="text-base font-extrabold text-emerald-400">
                  +{formatCompactSilver(topProfit.netProfitPerUnit)}
                </div>
                <div className="text-[11px] text-slate-400">
                  ROI {topProfit.roiPercent.toFixed(1)}%
                </div>
              </div>
            </div>
          ) : (
            <div className="text-xs text-slate-400 py-2">
              {isLoadingPrices
                ? "Sedang memuat harga market..."
                : "Klik Refresh Harga Live untuk melihat peluang."}
            </div>
          )}
        </div>

        <div className="rounded-2xl border border-amber-500/25 bg-gradient-to-br from-amber-950/35 to-slate-900/90 p-4">
          <div className="flex items-center justify-between text-xs text-amber-300 font-semibold mb-2">
            <span className="flex items-center gap-1.5">
              <Sparkles className="w-4 h-4" />
              ROI Modal Terbaik (%)
            </span>
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/30">
              Efisiensi Silver
            </span>
          </div>
          {topRoi ? (
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <ItemIcon
                  itemId={topRoi.item.iconId}
                  alt={topRoi.item.displayName}
                  size={44}
                />
                <div className="min-w-0">
                  <div className="font-bold text-sm text-white truncate">
                    {topRoi.item.displayName}
                  </div>
                  <div className="text-xs text-slate-400 truncate">
                    Jual di {topRoi.sellCity}
                  </div>
                </div>
              </div>
              <div className="text-right shrink-0">
                <div className="text-base font-extrabold text-amber-400">
                  {topRoi.roiPercent.toFixed(1)}%
                </div>
                <div className="text-[11px] text-slate-400">
                  +{formatCompactSilver(topRoi.netProfitPerUnit)}/item
                </div>
              </div>
            </div>
          ) : (
            <div className="text-xs text-slate-400 py-2">
              Belum ada item dengan ROI positif pada filter saat ini.
            </div>
          )}
        </div>

        <div className="rounded-2xl border border-sky-500/25 bg-gradient-to-br from-sky-950/40 to-slate-900/90 p-4">
          <div className="flex items-center justify-between text-xs text-sky-300 font-semibold mb-2">
            <span className="flex items-center gap-1.5">
              <Flame className="w-4 h-4" />
              {useFocus ? "Silver / Focus Tertinggi" : "Status Focus Mode"}
            </span>
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-sky-500/15 border border-sky-500/30">
              10.000 Focus/Hari
            </span>
          </div>
          {useFocus && topFocus ? (
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <ItemIcon
                  itemId={topFocus.item.iconId}
                  alt={topFocus.item.displayName}
                  size={44}
                />
                <div className="min-w-0">
                  <div className="font-bold text-sm text-white truncate">
                    {topFocus.item.displayName}
                  </div>
                  <div className="text-xs text-slate-400 truncate">
                    ~{topFocus.estimatedFocusPerUnit} Focus/item
                  </div>
                </div>
              </div>
              <div className="text-right shrink-0">
                <div className="text-base font-extrabold text-sky-400">
                  {formatSilver(topFocus.silverPerFocus)} s/F
                </div>
                <div className="text-[11px] text-slate-400">
                  ≈ {formatCompactSilver(topFocus.silverPerFocus * 10000)}/hari
                </div>
              </div>
            </div>
          ) : (
            <div className="text-xs text-slate-400 py-1 leading-relaxed">
              Mode <span className="text-slate-200 font-semibold">Tanpa Focus</span>{" "}
              aktif (cocok untuk mass crafting T4–T5). Nyalakan{" "}
              <span className="text-sky-300 font-semibold">Pakai Focus</span> di atas
              untuk melihat profit per Focus!
            </div>
          )}
        </div>
      </div>

      {/* Filters Toolbar */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4 space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-slate-400 flex items-center gap-1 mr-1">
            <Filter className="w-3.5 h-3.5" />
            Kategori:
          </span>
          {FILTER_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setCategoryFilter(cat.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                categoryFilter === cat.id
                  ? "bg-sky-500/20 text-sky-300 border border-sky-500/40"
                  : "bg-slate-950/70 text-slate-400 border border-slate-800 hover:text-slate-200"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <div className="flex flex-wrap items-center gap-2">
            {/* Tier Filter */}
            <div className="inline-flex rounded-xl bg-slate-950/80 border border-slate-800 p-0.5">
              {(["all", 4, 5, 6, 7] as const).map((t) => (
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

            {/* Enchant Filter */}
            <div className="inline-flex rounded-xl bg-slate-950/80 border border-slate-800 p-0.5">
              {(["all", 0, 1, 2] as const).map((e) => (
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

          <div className="flex flex-wrap items-center gap-3">
            {/* Search */}
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Cari item atau kota..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-8 pr-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-sky-500 w-48"
              />
            </div>

            {/* Sort */}
            <div className="flex items-center gap-1.5 bg-slate-950 border border-slate-800 rounded-xl px-2.5 py-1.5">
              <ArrowUpDown className="w-3.5 h-3.5 text-slate-400" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortKey)}
                className="bg-transparent text-xs font-semibold text-slate-200 focus:outline-none cursor-pointer"
              >
                <option value="profit" className="bg-slate-900">
                  Urut: Profit Tertinggi
                </option>
                <option value="roi" className="bg-slate-900">
                  Urut: ROI (%) Tertinggi
                </option>
                <option value="margin" className="bg-slate-900">
                  Urut: Margin (%)
                </option>
                <option value="silverPerFocus" className="bg-slate-900">
                  Urut: Silver / Focus
                </option>
                <option value="liquidity" className="bg-slate-900">
                  Urut: Paling Cepat Laku
                </option>
              </select>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400 pt-1">
          <div className="flex flex-wrap items-center gap-4">
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={hideMissing}
                onChange={(e) => setHideMissing(e.target.checked)}
                className="accent-amber-500 rounded"
              />
              <span>Sembunyikan item yang harga AODP-nya kosong</span>
            </label>
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={onlyProfitable}
                onChange={(e) => setOnlyProfitable(e.target.checked)}
                className="accent-emerald-500 rounded"
              />
              <span>Hanya tampilkan yang untung (&gt; 0)</span>
            </label>
          </div>
          <span>
            Menampilkan <strong className="text-slate-200">{filtered.length}</strong>{" "}
            dari {results.length} kombinasi resep
          </span>
        </div>
      </div>

      {/* Warning Banner about AODP Data */}
      <div className="rounded-xl border border-amber-500/20 bg-amber-500/5 px-4 py-2.5 flex items-start gap-2.5 text-xs text-amber-200/90">
        <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
        <p>
          <strong>Catatan Penting:</strong> Harga live berasal dari{" "}
          <em>Albion Online Data Project (AODP)</em> (dikumpulkan oleh pemain yang
          memakai Albion Data Client). Jika umur data sudah{" "}
          <span className="text-amber-300 font-semibold">&gt;12 jam</span> atau
          terlihat terlalu bagus, selalu klik <strong>Simulasi</strong> lalu cek
          ulang harga aktual di Market Fort Sterling in-game sebelum craft besar!
        </p>
      </div>

      {/* Results Table */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900/75 overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-800 bg-slate-950/70 text-[11px] uppercase tracking-wider text-slate-400">
                <th className="py-3 px-4">Item & Bonus FS</th>
                <th className="py-3 px-3">Bahan / Craft</th>
                <th className="py-3 px-3 text-right">Modal Bersih</th>
                <th className="py-3 px-3">Jual Terbaik</th>
                <th className="py-3 px-3 text-right">Profit / Item</th>
                <th className="py-3 px-3 text-right">ROI &amp; Margin</th>
                <th className="py-3 px-3 text-center">Data Harga</th>
                <th className="py-3 px-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/70 text-xs">
              {filtered.length === 0 ? (
                <tr>
                  <td
                    colSpan={8}
                    className="py-12 px-4 text-center text-slate-400"
                  >
                    {isLoadingPrices
                      ? "Sedang mengambil harga market live dari Albion Data Project..."
                      : "Tidak ada item yang cocok dengan filter ini. Coba matikan filter 'Hanya tampilkan yang untung' atau klik Refresh Harga Live."}
                  </td>
                </tr>
              ) : (
                filtered.map((res) => {
                  const isProfit = res.netProfitPerUnit > 0;
                  const totalCostPerUnit =
                    res.effectiveMaterialCost + res.stationFeeTotal;
                  const isStale =
                    res.oldestPriceHours !== null && res.oldestPriceHours > 12;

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
                            size={40}
                          />
                          <div>
                            <div className="font-bold text-sm text-slate-100 flex items-center gap-2 flex-wrap">
                              <span>{res.item.displayName}</span>
                              {res.item.isFortSterlingBonus ? (
                                <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-sky-500/15 text-sky-300 border border-sky-500/30">
                                  +15% FS
                                </span>
                              ) : (
                                <span className="text-[10px] font-medium px-1.5 py-0.5 rounded bg-slate-800 text-slate-400">
                                  Non-FS
                                </span>
                              )}
                            </div>
                            <div className="text-[11px] text-slate-400 flex items-center gap-2 mt-0.5">
                              <span>{CATEGORY_LABELS[res.item.category].split(" (")[0]}</span>
                              <span>•</span>
                              <span
                                className="text-amber-300"
                                title="Seberapa cepat barang ini laku di market"
                              >
                                {"★".repeat(res.item.liquidity)}
                                <span className="text-slate-700">
                                  {"★".repeat(5 - res.item.liquidity)}
                                </span>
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
                              className="text-[11px] text-slate-300 flex items-center gap-1.5"
                            >
                              <span className="font-mono text-sky-300">
                                {m.quantityPerCraft}x
                              </span>
                              <span>{m.label}</span>
                              <span className="text-slate-500">
                                ({formatCompactSilver(m.unitPrice)})
                              </span>
                            </div>
                          ))}
                          <div className="text-[10px] text-slate-500">
                            RRR {res.rrrPercent.toFixed(1)}%
                            {res.journalBonusTotal > 0
                              ? ` • +${formatCompactSilver(res.journalBonusTotal)} Journal`
                              : ""}
                          </div>
                        </div>
                      </td>

                      <td className="py-3 px-3 text-right font-mono">
                        <div className="text-slate-200 font-semibold">
                          {formatSilver(totalCostPerUnit)}
                        </div>
                        <div className="text-[10px] text-slate-500">
                          Awal: {formatCompactSilver(res.upfrontMaterialSilver)}
                        </div>
                      </td>

                      <td className="py-3 px-3">
                        <div className="flex flex-col gap-1 items-start">
                          <span className="font-mono font-semibold text-slate-100">
                            {res.sellUnitPrice > 0
                              ? formatSilver(res.sellUnitPrice)
                              : "—"}
                          </span>
                          <span
                            className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${getCityBadgeStyle(
                              res.sellCity
                            )}`}
                          >
                            {res.sellCity}
                            {res.sellCity === "Black Market" ||
                            res.sellCity === "Caerleon"
                              ? " ⚠️ RZ"
                              : ""}
                          </span>
                        </div>
                      </td>

                      <td className="py-3 px-3 text-right font-mono">
                        <div
                          className={`text-sm font-extrabold ${
                            isProfit ? "text-emerald-400" : "text-rose-400"
                          }`}
                        >
                          {isProfit ? "+" : ""}
                          {formatSilver(res.netProfitPerUnit)}
                        </div>
                        {useFocus && res.silverPerFocus > 0 ? (
                          <div className="text-[10px] text-sky-300">
                            {formatSilver(res.silverPerFocus)} s/Focus
                          </div>
                        ) : null}
                      </td>

                      <td className="py-3 px-3 text-right font-mono">
                        <div
                          className={`font-bold ${
                            res.roiPercent > 0
                              ? "text-emerald-300"
                              : "text-rose-300"
                          }`}
                        >
                          {res.roiPercent.toFixed(1)}% ROI
                        </div>
                        <div className="text-[10px] text-slate-400">
                          Margin {res.profitMarginPercent.toFixed(1)}%
                        </div>
                      </td>

                      <td className="py-3 px-3 text-center">
                        <span
                          className={`text-[11px] px-2 py-0.5 rounded-full ${
                            isStale
                              ? "bg-amber-500/15 text-amber-300"
                              : "bg-slate-800 text-slate-300"
                          }`}
                        >
                          {formatPriceAge(res.oldestPriceHours)}
                        </span>
                      </td>

                      <td className="py-3 px-4 text-right">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => onSelectForCalculator(res.item)}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-sky-500/15 hover:bg-sky-500/25 text-sky-300 border border-sky-500/30 font-semibold transition-colors cursor-pointer"
                            title="Buka di Kalkulator Detail & Edit Harga Manual"
                          >
                            <Calculator className="w-3.5 h-3.5" />
                            <span>Simulasi</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => onAddToShoppingList(res.item, 10)}
                            className="inline-flex items-center gap-1 px-2 py-1.5 rounded-lg bg-amber-500/15 hover:bg-amber-500/25 text-amber-300 border border-amber-500/30 font-semibold transition-colors cursor-pointer"
                            title="Tambah 10x ke Daftar Belanja Bahan"
                          >
                            <Plus className="w-3.5 h-3.5" />
                            <span>10x</span>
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
