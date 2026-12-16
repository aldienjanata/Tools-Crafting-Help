"use client";

import { useState } from "react";
import {
  BookOpenCheck,
  ChevronDown,
  ChevronUp,
  Coins,
  Crown,
  Flame,
  MapPin,
  RefreshCw,
  Server,
  ShoppingBag,
  SlidersHorizontal,
  Store,
  Timer,
} from "lucide-react";
import {
  ALBION_SERVERS,
  ALL_CRAFT_CITIES,
  CITY_SPECIALTIES,
} from "@/lib/albion/constants";
import type {
  AlbionServerId,
  CraftingCity,
  CraftingOptions,
  MaterialBuyMode,
  MaterialSourceMode,
  SellDestinationMode,
  SellMode,
} from "@/lib/albion/types";

interface GlobalConfigBarProps {
  server: AlbionServerId;
  onServerChange: (server: AlbionServerId) => void;
  options: CraftingOptions;
  onOptionsChange: (updater: (prev: CraftingOptions) => CraftingOptions) => void;
  isLoadingPrices: boolean;
  autoRefresh: boolean;
  onAutoRefreshChange: (enabled: boolean) => void;
  lastFetchedAt: string | null;
  priceStatusText: string;
  onRefreshPrices: () => void;
}

export function GlobalConfigBar({
  server,
  onServerChange,
  options,
  onOptionsChange,
  isLoadingPrices,
  autoRefresh,
  onAutoRefreshChange,
  lastFetchedAt,
  priceStatusText,
  onRefreshPrices,
}: GlobalConfigBarProps) {
  const [mobileExpanded, setMobileExpanded] = useState(false);

  const update = <K extends keyof CraftingOptions>(
    key: K,
    value: CraftingOptions[K]
  ) => {
    onOptionsChange((prev) => ({ ...prev, [key]: value }));
  };

  const citySpec = CITY_SPECIALTIES[options.craftCity];

  return (
    <section className="rounded-2xl border border-slate-800/90 bg-slate-900/75 backdrop-blur-md p-3.5 sm:p-5 shadow-xl shadow-black/30 space-y-3.5">
      {/* Row 1: Server + Craft City + Live Sync */}
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-3 pb-3.5 border-b border-slate-800/80">
        <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-2.5 sm:gap-4">
          {/* Server */}
          <div className="flex items-center gap-2 flex-wrap">
            <span className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-sky-400">
              <Server className="w-3.5 h-3.5" />
              Server:
            </span>
            <div className="inline-flex rounded-xl bg-slate-950/90 p-0.5 border border-slate-800">
              {(Object.keys(ALBION_SERVERS) as AlbionServerId[]).map((srvKey) => {
                const srv = ALBION_SERVERS[srvKey];
                const active = server === srvKey;
                return (
                  <button
                    key={srvKey}
                    type="button"
                    onClick={() => onServerChange(srvKey)}
                    className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                      active
                        ? "bg-sky-500/20 text-sky-300 border border-sky-500/40"
                        : "text-slate-400 hover:text-slate-200 border border-transparent"
                    }`}
                  >
                    {srv.shortLabel}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Kota Tempat Craft */}
          <div className="flex items-center gap-2 flex-wrap">
            <span className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-amber-400">
              <MapPin className="w-3.5 h-3.5" />
              Kota Craft:
            </span>
            <select
              value={options.craftCity}
              onChange={(e) => update("craftCity", e.target.value as CraftingCity)}
              className="rounded-xl bg-slate-950 border border-amber-500/40 px-3 py-1.5 text-xs font-bold text-amber-200 focus:outline-none focus:border-amber-400 cursor-pointer"
            >
              {ALL_CRAFT_CITIES.map((city) => (
                <option key={city} value={city} className="bg-slate-900 text-slate-100">
                  {city} ({CITY_SPECIALTIES[city].zoneType})
                </option>
              ))}
            </select>
            <span className="text-[11px] text-slate-400 hidden sm:inline">
              Bonus: <strong className="text-sky-300">{citySpec.refining}</strong> •{" "}
              <span className="text-slate-300">{citySpec.crafting.slice(0, 3).join(", ")}</span>
            </span>
          </div>
        </div>

        {/* Live Refresh + Auto-Refresh */}
        <div className="flex flex-wrap items-center justify-between sm:justify-end gap-2">
          <div className="text-[11px] text-slate-400">
            <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 mr-1.5 align-middle animate-pulse" />
            {priceStatusText}
            {lastFetchedAt ? (
              <span className="ml-1 text-slate-500">
                ({new Date(lastFetchedAt).toLocaleTimeString("id-ID", {
                  hour: "2-digit",
                  minute: "2-digit",
                })})
              </span>
            ) : null}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onAutoRefreshChange(!autoRefresh)}
              className={`inline-flex items-center gap-1.5 px-2.5 py-2 rounded-xl border text-[11px] font-semibold transition-colors cursor-pointer ${
                autoRefresh
                  ? "bg-emerald-500/15 border-emerald-500/40 text-emerald-300"
                  : "bg-slate-950/70 border-slate-800 text-slate-400 hover:text-slate-200"
              }`}
              title="Otomatis refresh harga AODP setiap 3 menit"
            >
              <Timer className="w-3.5 h-3.5" />
              <span>Auto 3m {autoRefresh ? "ON" : "OFF"}</span>
            </button>

            <button
              type="button"
              onClick={onRefreshPrices}
              disabled={isLoadingPrices}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-60 text-slate-950 font-bold text-xs transition-colors cursor-pointer shadow-md shadow-amber-500/15"
            >
              <RefreshCw
                className={`w-3.5 h-3.5 ${isLoadingPrices ? "animate-spin" : ""}`}
              />
              <span>{isLoadingPrices ? "Sync..." : "Refresh"}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Collapsible Toggle */}
      <div className="sm:hidden">
        <button
          type="button"
          onClick={() => setMobileExpanded((prev) => !prev)}
          className="w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl bg-slate-950/80 border border-slate-800 text-xs text-slate-200 cursor-pointer"
        >
          <span className="flex items-center gap-2 truncate">
            <SlidersHorizontal className="w-3.5 h-3.5 text-sky-400 shrink-0" />
            <span className="truncate font-semibold">
              {options.hasPremium ? "Premium 4%" : "Non-Prem 8%"} •{" "}
              {options.useFocus ? "Focus ON" : "No Focus"} •{" "}
              {options.materialBuyMode === "buy_order" ? "Buy Order" : "Instant"}
            </span>
          </span>
          {mobileExpanded ? (
            <ChevronUp className="w-4 h-4 text-slate-400 shrink-0" />
          ) : (
            <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
          )}
        </button>
      </div>

      {/* Row 2: Account & Trading Strategy Controls (always visible >=sm, collapsible on mobile) */}
      <div className={`${mobileExpanded ? "block" : "hidden"} sm:block space-y-3`}>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-2.5 sm:gap-3">
          {/* Premium Toggle */}
          <button
            type="button"
            onClick={() => update("hasPremium", !options.hasPremium)}
            className={`flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl border text-left transition-all cursor-pointer ${
              options.hasPremium
                ? "bg-amber-500/15 border-amber-500/40 text-amber-200"
                : "bg-slate-950/70 border-slate-800 text-slate-400 hover:border-slate-700"
            }`}
          >
            <div className="flex items-center gap-2 min-w-0">
              <Crown
                className={`w-4 h-4 shrink-0 ${
                  options.hasPremium ? "text-amber-400" : "text-slate-500"
                }`}
              />
              <div className="truncate">
                <div className="text-xs font-bold">
                  {options.hasPremium ? "Premium Aktif" : "Non-Premium"}
                </div>
                <div className="text-[11px] opacity-80">
                  Tax Market {options.hasPremium ? "4%" : "8%"}
                </div>
              </div>
            </div>
            <span
              className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                options.hasPremium
                  ? "bg-amber-400/20 text-amber-300"
                  : "bg-slate-800 text-slate-400"
              }`}
            >
              {options.hasPremium ? "ON" : "OFF"}
            </span>
          </button>

          {/* Focus Toggle */}
          <button
            type="button"
            onClick={() => update("useFocus", !options.useFocus)}
            className={`flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl border text-left transition-all cursor-pointer ${
              options.useFocus
                ? "bg-sky-500/15 border-sky-500/40 text-sky-200"
                : "bg-slate-950/70 border-slate-800 text-slate-400 hover:border-slate-700"
            }`}
          >
            <div className="flex items-center gap-2 min-w-0">
              <Flame
                className={`w-4 h-4 shrink-0 ${
                  options.useFocus ? "text-sky-400" : "text-slate-500"
                }`}
              />
              <div className="truncate">
                <div className="text-xs font-bold">
                  {options.useFocus ? "Pakai Focus" : "Tanpa Focus"}
                </div>
                <div className="text-[11px] opacity-80">
                  {options.useFocus ? "+59% Bonus RRR" : "Mass Craft Mode"}
                </div>
              </div>
            </div>
            <span
              className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                options.useFocus
                  ? "bg-sky-400/20 text-sky-300"
                  : "bg-slate-800 text-slate-400"
              }`}
            >
              {options.useFocus ? "ON" : "OFF"}
            </span>
          </button>

          {/* Journal Toggle */}
          <button
            type="button"
            onClick={() => update("includeJournals", !options.includeJournals)}
            className={`flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl border text-left transition-all cursor-pointer ${
              options.includeJournals
                ? "bg-emerald-500/15 border-emerald-500/40 text-emerald-200"
                : "bg-slate-950/70 border-slate-800 text-slate-400 hover:border-slate-700"
            }`}
          >
            <div className="flex items-center gap-2 min-w-0">
              <BookOpenCheck
                className={`w-4 h-4 shrink-0 ${
                  options.includeJournals ? "text-emerald-400" : "text-slate-500"
                }`}
              />
              <div className="truncate">
                <div className="text-xs font-bold">Bonus Journal</div>
                <div className="text-[11px] opacity-80">
                  {options.includeJournals ? "Ikut Dihitung" : "Tidak Dihitung"}
                </div>
              </div>
            </div>
            <span
              className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                options.includeJournals
                  ? "bg-emerald-400/20 text-emerald-300"
                  : "bg-slate-800 text-slate-400"
              }`}
            >
              {options.includeJournals ? "ON" : "OFF"}
            </span>
          </button>

          {/* Cara Beli Bahan */}
          <div className="px-3 py-2 rounded-xl bg-slate-950/70 border border-slate-800 flex flex-col justify-center">
            <label className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-1 mb-1">
              <ShoppingBag className="w-3 h-3 text-sky-400" />
              Cara Beli Bahan
            </label>
            <select
              value={options.materialBuyMode}
              onChange={(e) =>
                update("materialBuyMode", e.target.value as MaterialBuyMode)
              }
              className="bg-transparent text-xs font-semibold text-slate-100 focus:outline-none cursor-pointer"
            >
              <option value="buy_order" className="bg-slate-900">
                Buy Order (+2.5% fee, Lebih Murah)
              </option>
              <option value="instant_buy" className="bg-slate-900">
                Instant Buy (Langsung Dapat)
              </option>
            </select>
          </div>

          {/* Lokasi Jual */}
          <div className="px-3 py-2 rounded-xl bg-slate-950/70 border border-slate-800 flex flex-col justify-center">
            <label className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-1 mb-1">
              <Store className="w-3 h-3 text-amber-400" />
              Target Kota Jual
            </label>
            <select
              value={options.sellDestination}
              onChange={(e) =>
                update("sellDestination", e.target.value as SellDestinationMode)
              }
              className="bg-transparent text-xs font-semibold text-slate-100 focus:outline-none cursor-pointer"
            >
              <option value="best_all" className="bg-slate-900">
                Kota Termahal (Semua + BM)
              </option>
              <option value="best_royal" className="bg-slate-900">
                Royal Cities Termahal (Aman)
              </option>
              <option value="craft_city" className="bg-slate-900">
                Kota Craft ({options.craftCity})
              </option>
              <option value="Black Market" className="bg-slate-900">
                Black Market Caerleon
              </option>
              <option value="Fort Sterling" className="bg-slate-900">
                Fort Sterling
              </option>
              <option value="Martlock" className="bg-slate-900">
                Martlock
              </option>
              <option value="Lymhurst" className="bg-slate-900">
                Lymhurst
              </option>
              <option value="Bridgewatch" className="bg-slate-900">
                Bridgewatch
              </option>
              <option value="Thetford" className="bg-slate-900">
                Thetford
              </option>
              <option value="Caerleon" className="bg-slate-900">
                Caerleon Market
              </option>
              <option value="Brecilien" className="bg-slate-900">
                Brecilien
              </option>
            </select>
          </div>

          {/* Station Fee + Sumber Bahan */}
          <div className="px-3 py-2 rounded-xl bg-slate-950/70 border border-slate-800 flex flex-col justify-center gap-1">
            <div className="flex items-center justify-between gap-2">
              <label className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-1">
                <Coins className="w-3 h-3 text-amber-400" />
                Fee Station
              </label>
              <input
                type="number"
                min={0}
                max={5000}
                step={50}
                value={options.stationFeePer100Nutrition}
                onChange={(e) =>
                  update(
                    "stationFeePer100Nutrition",
                    Math.max(0, Number(e.target.value) || 0)
                  )
                }
                className="w-16 text-right bg-slate-900 border border-slate-700 rounded px-1.5 py-0.5 text-xs font-mono text-amber-300 focus:outline-none focus:border-amber-500"
              />
            </div>
            <div className="flex items-center justify-between gap-1 text-[11px] text-slate-400">
              <span>Beli di:</span>
              <select
                value={options.materialSourceMode}
                onChange={(e) =>
                  update(
                    "materialSourceMode",
                    e.target.value as MaterialSourceMode
                  )
                }
                className="bg-transparent font-semibold text-sky-300 focus:outline-none cursor-pointer text-right"
              >
                <option value="craft_city" className="bg-slate-900">
                  {options.craftCity}
                </option>
                <option value="cheapest_royal" className="bg-slate-900">
                  Royal Termurah
                </option>
              </select>
            </div>
          </div>
        </div>

        {/* Extra row: Sell mode & Daily bonus */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pt-1 text-xs text-slate-400">
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2">
              <span>Mode Jual:</span>
              <select
                value={options.sellMode}
                onChange={(e) => update("sellMode", e.target.value as SellMode)}
                className="bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-slate-200 focus:outline-none"
              >
                <option value="sell_order">
                  Sell Order (+2.5% setup fee)
                </option>
                <option value="instant_sell">
                  Instant Sell / Direct BM (0% setup)
                </option>
              </select>
            </div>
            <div className="flex items-center gap-2">
              <span>Daily Bonus:</span>
              <div className="inline-flex rounded-lg bg-slate-950 border border-slate-800 p-0.5">
                {([0, 10, 20] as const).map((bonus) => (
                  <button
                    key={bonus}
                    type="button"
                    onClick={() => update("dailyBonusPercent", bonus)}
                    className={`px-2 py-0.5 rounded-md text-xs font-semibold cursor-pointer ${
                      options.dailyBonusPercent === bonus
                        ? "bg-emerald-500/20 text-emerald-300"
                        : "text-slate-400 hover:text-slate-200"
                    }`}
                  >
                    {bonus === 0 ? "Normal" : `+${bonus}%`}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <p className="text-[11px] text-slate-400 hidden lg:block">
            💡 Pilih kota di atas untuk otomatis mengaktifkan bonus +15% / +40% kota tersebut.
          </p>
        </div>
      </div>
    </section>
  );
}
