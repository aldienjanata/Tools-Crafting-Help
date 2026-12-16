"use client";

import { useMemo, useState } from "react";
import {
  AlertTriangle,
  ArrowUpDown,
  Calculator,
  Filter,
  Flame,
  MapPin,
  Plus,
  Search,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { ALL_CRAFT_CITIES, CATEGORY_LABELS } from "@/lib/albion/constants";
import { formatPriceAge } from "@/lib/albion/calculator";
import type {
  CraftCalculationResult,
  CraftingCategory,
  CraftingCity,
  Enchantment,
  ResolvedCraftItem,
  Tier,
} from "@/lib/albion/types";
import { formatCompactSilver, formatSilver } from "@/lib/format";
import { ItemIcon } from "./ItemIcon";

interface OpportunityFinderProps {
  results: CraftCalculationResult[];
  craftCity: CraftingCity;
  useFocus: boolean;
  isLoadingPrices: boolean;
  onSelectForCalculator: (item: ResolvedCraftItem) => void;
  onAddToShoppingList: (item: ResolvedCraftItem, qty: number) => void;
}

type SortKey = "profit" | "margin" | "roi" | "silverPerFocus" | "liquidity";

const FILTER_CATEGORIES: Array<{
  id: "current_city_bonus" | "all" | CraftingCategory;
  label: string;
}> = [
  { id: "current_city_bonus", label: "Bonus Kota Craft Ini (+15%)" },
  { id: "all", label: "Semua Item" },
  { id: "cloth_robe", label: "Cloth Robes" },
  { id: "plate_helmet", label: "Plate Helmets" },
  { id: "spear", label: "Spears" },
  { id: "hammer", label: "Hammers" },
  { id: "holy_staff", label: "Holy Staffs" },
  { id: "axe_frost", label: "Axes & Frost" },
  { id: "sword_bow", label: "Swords & Bows" },
  { id: "dagger_xbow", label: "Daggers, Xbow & Cursed" },
  { id: "mace_fire_nature", label: "Maces, Fire & Nature" },
  { id: "armor_other", label: "Armor Kota Lain" },
  { id: "offhand", label: "Off-hands" },
  { id: "war_gloves", label: "War Gloves" },
  { id: "bag_cape", label: "Bags & Capes" },
];

export function OpportunityFinder({
  results,
  craftCity,
  useFocus,
  isLoadingPrices,
  onSelectForCalculator,
  onAddToShoppingList,
}: OpportunityFinderProps) {
  const [categoryFilter, setCategoryFilter] = useState<
    "current_city_bonus" | "all" | CraftingCategory
  >("current_city_bonus");
  const [bonusCityFilter, setBonusCityFilter] = useState<CraftingCity | "all">("all");
  const [tierFilter, setTierFilter] = useState<Tier | "all">("all");
  const [enchantFilter, setEnchantFilter] = useState<Enchantment | "all">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [hideMissing, setHideMissing] = useState(true);
  const [onlyProfitable, setOnlyProfitable] = useState(false);
  const [sortBy, setSortBy] = useState<SortKey>("profit");

  const filtered = useMemo(() => {
    return results
      .filter((r) => {
        if (categoryFilter === "current_city_bonus" && !r.isCityBonusActive) {
          return false;
        }
        if (
          categoryFilter !== "all" &&
          categoryFilter !== "current_city_bonus" &&
          r.item.category !== categoryFilter
        ) {
          return false;
        }
        if (bonusCityFilter !== "all" && r.item.bonusCity !== bonusCityFilter) {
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
            !r.item.bonusCity.toLowerCase().includes(q) &&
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
    bonusCityFilter,
    tierFilter,
    enchantFilter,
    hideMissing,
    onlyProfitable,
    searchQuery,
    sortBy,
  ]);

  const validResults = useMemo(
    () =>
      results.filter(
        (r) =>
          !r.hasMissingPrices &&
          r.sellUnitPrice > 0 &&
          (categoryFilter !== "current_city_bonus" || r.isCityBonusActive)
      ),
    [results, categoryFilter]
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
    if (city === craftCity) {
      return "bg-sky-500/15 text-sky-300 border-sky-500/30";
    }
    if (city === "Black Market" || city === "Caerleon") {
      return "bg-rose-500/15 text-rose-300 border-rose-500/30";
    }
    return "bg-emerald-500/15 text-emerald-300 border-emerald-500/30";
  };

  return (
    <div className="space-y-4 sm:space-y-5">
      {/* Top KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4">
        <div className="rounded-2xl border border-emerald-500/25 bg-gradient-to-br from-emerald-950/40 to-slate-900/90 p-3.5 sm:p-4">
          <div className="flex items-center justify-between text-xs text-emerald-300 font-semibold mb-2">
            <span className="flex items-center gap-1.5">
              <TrendingUp className="w-4 h-4" />
              Profit Tertinggi / Item
            </span>
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30">
              {craftCity}
            </span>
          </div>
          {topProfit ? (
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <ItemIcon
                  itemId={topProfit.item.iconId}
                  alt={topProfit.item.displayName}
                  size={42}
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
                : "Belum ada data atau ganti filter kategori."}
            </div>
          )}
        </div>

        <div className="rounded-2xl border border-amber-500/25 bg-gradient-to-br from-amber-950/35 to-slate-900/90 p-3.5 sm:p-4">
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
              <div className="flex items-center gap-2.5 min-w-0">
                <ItemIcon
                  itemId={topRoi.item.iconId}
                  alt={topRoi.item.displayName}
                  size={42}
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

        <div className="rounded-2xl border border-sky-500/25 bg-gradient-to-br from-sky-950/40 to-slate-900/90 p-3.5 sm:p-4">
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
              <div className="flex items-center gap-2.5 min-w-0">
                <ItemIcon
                  itemId={topFocus.item.iconId}
                  alt={topFocus.item.displayName}
                  size={42}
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
              aktif. Nyalakan{" "}
              <span className="text-sky-300 font-semibold">Pakai Focus</span> di
              pengaturan untuk melihat profit per Focus.
            </div>
          )}
        </div>
      </div>

      {/* Filters Toolbar */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-3.5 sm:p-4 space-y-3">
        {/* Scrollable category pills on mobile */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          <span className="text-xs font-semibold text-slate-400 flex items-center gap-1 shrink-0">
            <Filter className="w-3.5 h-3.5" />
            Kategori:
          </span>
          {FILTER_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setCategoryFilter(cat.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer shrink-0 ${
                categoryFilter === cat.id
                  ? "bg-sky-500/20 text-sky-300 border border-sky-500/40"
                  : "bg-slate-950/70 text-slate-400 border border-slate-800 hover:text-slate-200"
              }`}
            >
              {cat.id === "current_city_bonus"
                ? `Bonus ${craftCity} (+15%)`
                : cat.label}
            </button>
          ))}
        </div>

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-2.5 pt-1">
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
                  {t === "all" ? "Semua" : `T${t}`}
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
                  {e === "all" ? "All .X" : `.${e}`}
                </button>
              ))}
            </div>

            {/* Filter Kota Bonus Item */}
            <div className="inline-flex items-center gap-1.5 rounded-xl bg-slate-950/80 border border-slate-800 px-2.5 py-1">
              <MapPin className="w-3.5 h-3.5 text-amber-400" />
              <select
                value={bonusCityFilter}
                onChange={(e) =>
                  setBonusCityFilter(e.target.value as CraftingCity | "all")
                }
                className="bg-transparent text-xs font-semibold text-slate-200 focus:outline-none cursor-pointer"
              >
                <option value="all" className="bg-slate-900">
                  Bonus Kota: Semua
                </option>
                {ALL_CRAFT_CITIES.map((city) => (
                  <option key={city} value={city} className="bg-slate-900">
                    Spesialis {city}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {/* Search */}
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Cari item atau kota..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-8 pr-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-sky-500 w-full"
              />
            </div>

            {/* Sort */}
            <div className="flex items-center gap-1.5 bg-slate-950 border border-slate-800 rounded-xl px-2.5 py-1.5">
              <ArrowUpDown className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortKey)}
                className="bg-transparent text-xs font-semibold text-slate-200 focus:outline-none cursor-pointer w-full"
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
          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={hideMissing}
                onChange={(e) => setHideMissing(e.target.checked)}
                className="accent-amber-500 rounded"
              />
              <span>Sembunyikan harga kosong</span>
            </label>
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={onlyProfitable}
                onChange={(e) => setOnlyProfitable(e.target.checked)}
                className="accent-emerald-500 rounded"
              />
              <span>Hanya yang untung (&gt; 0)</span>
            </label>
          </div>
          <span>
            <strong className="text-slate-200">{filtered.length}</strong> dari{" "}
            {results.length} resep
          </span>
        </div>
      </div>

      {/* Warning Banner */}
      <div className="rounded-xl border border-amber-500/20 bg-amber-500/5 px-3.5 py-2.5 flex items-start gap-2.5 text-xs text-amber-200/90">
        <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
        <p>
          Data harga dari <em>AODP</em>. Jika umur data{" "}
          <span className="text-amber-300 font-semibold">&gt;12 jam</span>, cek
          ulang harga asli in-game lewat tab <strong>Simulasi</strong> sebelum
          craft massal.
        </p>
      </div>

      {/* MOBILE CARD VIEW (<768px) */}
      <div className="md:hidden space-y-3">
        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-slate-800 bg-slate-900/75 p-8 text-center text-xs text-slate-400">
            {isLoadingPrices
              ? "Sedang memuat harga market live..."
              : "Tidak ada item yang cocok. Coba ubah kategori ke 'Semua Item' atau matikan filter 'Hanya yang untung'."}
          </div>
        ) : (
          filtered.map((res) => {
            const isProfit = res.netProfitPerUnit > 0;
            const totalCostPerUnit =
              res.effectiveMaterialCost + res.stationFeeTotal;
            return (
              <div
                key={res.item.id}
                className="rounded-2xl border border-slate-800 bg-slate-900/85 p-4 space-y-3 shadow-md"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-3 min-w-0">
                    <ItemIcon
                      itemId={res.item.iconId}
                      alt={res.item.displayName}
                      size={44}
                    />
                    <div className="min-w-0">
                      <div className="font-bold text-sm text-white truncate">
                        {res.item.displayName}
                      </div>
                      <div className="flex flex-wrap items-center gap-1.5 mt-1">
                        {res.isCityBonusActive ? (
                          <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-sky-500/15 text-sky-300 border border-sky-500/30">
                            +{res.activeLocalBonusPercent}% {craftCity}
                          </span>
                        ) : (
                          <span className="text-[10px] font-medium px-1.5 py-0.5 rounded bg-slate-800 text-slate-400">
                            Bonus: {res.item.bonusCity}
                          </span>
                        )}
                        <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-800 text-slate-300">
                          {formatPriceAge(res.oldestPriceHours)}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <div
                      className={`text-base font-extrabold font-mono ${
                        isProfit ? "text-emerald-400" : "text-rose-400"
                      }`}
                    >
                      {isProfit ? "+" : ""}
                      {formatCompactSilver(res.netProfitPerUnit)}
                    </div>
                    <div className="text-[11px] font-mono text-amber-300">
                      {res.roiPercent.toFixed(1)}% ROI
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs bg-slate-950/75 rounded-xl p-2.5 border border-slate-800/80">
                  <div>
                    <div className="text-[10px] text-slate-400">Modal Bersih</div>
                    <div className="font-mono font-semibold text-slate-200">
                      {formatSilver(totalCostPerUnit)}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-[10px] text-slate-400">
                      Jual ({res.sellCity})
                    </div>
                    <div className="font-mono font-semibold text-emerald-300">
                      {formatSilver(res.sellUnitPrice)}
                    </div>
                  </div>
                </div>

                <div className="text-[11px] text-slate-400 flex flex-wrap gap-x-3 gap-y-1">
                  {res.materials.map((m) => (
                    <span key={m.itemId}>
                      <strong className="text-sky-300">{m.quantityPerCraft}x</strong>{" "}
                      {m.label} ({formatCompactSilver(m.unitPrice)})
                    </span>
                  ))}
                </div>

                <div className="grid grid-cols-2 gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => onSelectForCalculator(res.item)}
                    className="py-2.5 px-3 rounded-xl bg-sky-500/15 hover:bg-sky-500/25 text-sky-300 border border-sky-500/30 font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Calculator className="w-3.5 h-3.5" />
                    Simulasi Batch
                  </button>
                  <button
                    type="button"
                    onClick={() => onAddToShoppingList(res.item, 10)}
                    className="py-2.5 px-3 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 text-amber-300 border border-amber-500/30 font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    +10x Belanja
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
                <th className="py-3 px-4">Item &amp; Bonus Kota</th>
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
                      : "Tidak ada item yang cocok dengan filter ini. Coba pilih 'Semua Item' atau klik Refresh."}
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
                              {res.isCityBonusActive ? (
                                <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-sky-500/15 text-sky-300 border border-sky-500/30">
                                  +{res.activeLocalBonusPercent}% {craftCity}
                                </span>
                              ) : (
                                <span className="text-[10px] font-medium px-1.5 py-0.5 rounded bg-slate-800 text-slate-400">
                                  Bonus: {res.item.bonusCity}
                                </span>
                              )}
                            </div>
                            <div className="text-[11px] text-slate-400 flex items-center gap-2 mt-0.5">
                              <span>{CATEGORY_LABELS[res.item.category].split(" (")[0]}</span>
                              <span>•</span>
                              <span className="text-amber-300">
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
                          >
                            <Calculator className="w-3.5 h-3.5" />
                            <span>Simulasi</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => onAddToShoppingList(res.item, 10)}
                            className="inline-flex items-center gap-1 px-2 py-1.5 rounded-lg bg-amber-500/15 hover:bg-amber-500/25 text-amber-300 border border-amber-500/30 font-semibold transition-colors cursor-pointer"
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
