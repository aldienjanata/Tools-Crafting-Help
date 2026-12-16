"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  BookOpen,
  Calculator,
  Compass,
  Hammer,
  Layers,
  Shield,
  ShoppingCart,
  TrendingUp,
} from "lucide-react";
import { calculateCraftingProfit } from "@/lib/albion/calculator";
import {
  buildAllCraftCatalog,
  buildAllRefiningCatalog,
  getAllRequiredItemIds,
} from "@/lib/albion/catalog";
import type {
  AlbionServerId,
  CraftingCity,
  CraftingOptions,
  PriceMap,
  ResolvedCraftItem,
  ShoppingPlanEntry,
} from "@/lib/albion/types";
import { BatchCalculator } from "./BatchCalculator";
import { CityCraftingGuide } from "./CityCraftingGuide";
import { GlobalConfigBar } from "./GlobalConfigBar";
import { OpportunityFinder } from "./OpportunityFinder";
import { RefiningLab } from "./RefiningLab";
import { ShoppingListDrawer } from "./ShoppingListDrawer";

type ActiveTab = "finder" | "calculator" | "refining" | "guide";

const DEFAULT_OPTIONS: CraftingOptions = {
  craftCity: "Fort Sterling",
  hasPremium: true,
  useFocus: false,
  dailyBonusPercent: 0,
  stationFeePer100Nutrition: 400,
  materialBuyMode: "buy_order",
  materialSourceMode: "craft_city",
  sellMode: "sell_order",
  sellDestination: "best_all",
  includeJournals: true,
  quantity: 1,
  focusSpecLevel: 25,
};

export function CraftingDashboard() {
  const craftCatalog = useMemo(
    () => buildAllCraftCatalog([4, 5, 6, 7], [0, 1, 2]),
    []
  );
  const refiningCatalog = useMemo(() => buildAllRefiningCatalog(), []);
  const fullCatalog = useMemo(
    () => [...craftCatalog, ...refiningCatalog],
    [craftCatalog, refiningCatalog]
  );

  const allItemIds = useMemo(
    () => getAllRequiredItemIds(fullCatalog),
    [fullCatalog]
  );

  const [activeTab, setActiveTab] = useState<ActiveTab>("finder");
  const [server, setServer] = useState<AlbionServerId>("east");
  const [options, setOptions] = useState<CraftingOptions>(DEFAULT_OPTIONS);
  const [autoRefresh, setAutoRefresh] = useState<boolean>(true);
  const [selectedCalcItem, setSelectedCalcItem] = useState<ResolvedCraftItem>(
    () =>
      craftCatalog.find((i) => i.id === "T4_ARMOR_CLOTH_SET2@1") ||
      craftCatalog[0]
  );

  const [priceMap, setPriceMap] = useState<PriceMap>({});
  const [isLoadingPrices, setIsLoadingPrices] = useState<boolean>(false);
  const [lastFetchedAt, setLastFetchedAt] = useState<string | null>(null);
  const [priceStatusText, setPriceStatusText] = useState<string>(
    "Menyiapkan data harga live..."
  );

  const [shoppingList, setShoppingList] = useState<ShoppingPlanEntry[]>([]);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const hasLoadedStorageRef = useRef(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        const savedServer = localStorage.getItem("albion_helper_server");
        if (
          savedServer === "east" ||
          savedServer === "west" ||
          savedServer === "europe"
        ) {
          setServer(savedServer);
        }
        const savedOpts = localStorage.getItem("albion_helper_options");
        if (savedOpts) {
          const parsed = JSON.parse(savedOpts);
          // Migrate old materialSourceMode value if present
          if (parsed.materialSourceMode === "fort_sterling") {
            parsed.materialSourceMode = "craft_city";
          }
          setOptions((prev) => ({ ...prev, ...parsed }));
        }
        const savedList = localStorage.getItem("albion_helper_shopping");
        if (savedList) {
          setShoppingList(JSON.parse(savedList));
        }
      } catch {
        // ignore storage error
      } finally {
        hasLoadedStorageRef.current = true;
      }
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!hasLoadedStorageRef.current) return;
    try {
      localStorage.setItem("albion_helper_server", server);
      localStorage.setItem("albion_helper_options", JSON.stringify(options));
      localStorage.setItem("albion_helper_shopping", JSON.stringify(shoppingList));
    } catch {
      // ignore storage error
    }
  }, [server, options, shoppingList]);

  const fetchLivePrices = useCallback(
    async (targetServer: AlbionServerId) => {
      setIsLoadingPrices(true);
      setPriceStatusText("Mengambil harga live AODP...");

      try {
        // Split all IDs into batches of 180 to keep API requests fast & URL-safe
        const batchSize = 180;
        const batches: string[][] = [];
        for (let i = 0; i < allItemIds.length; i += batchSize) {
          batches.push(allItemIds.slice(i, i + batchSize));
        }

        const responses = await Promise.all(
          batches.map(async (batch) => {
            const res = await fetch(
              `/api/prices?server=${targetServer}&items=${encodeURIComponent(
                batch.join(",")
              )}`
            );
            if (!res.ok) {
              throw new Error(`HTTP ${res.status}`);
            }
            return res.json();
          })
        );

        const merged: PriceMap = {};
        let hasError = false;

        for (const payload of responses) {
          if (payload.partialErrors?.length) {
            hasError = true;
          }
          const prices = payload.prices as PriceMap;
          for (const [itemId, cities] of Object.entries(prices)) {
            merged[itemId] = { ...(merged[itemId] || {}), ...cities };
          }
        }

        const foundTotal = Object.keys(merged).length;
        setPriceMap(merged);
        setLastFetchedAt(new Date().toISOString());
        setPriceStatusText(
          hasError
            ? `Live (${foundTotal} item, sebagian timeout)`
            : `Live (${foundTotal} item)`
        );
      } catch {
        setPriceStatusText(
          "Gagal memuat AODP — gunakan edit manual di Kalkulator"
        );
      } finally {
        setIsLoadingPrices(false);
      }
    },
    [allItemIds]
  );

  useEffect(() => {
    const timer = setTimeout(() => {
      void fetchLivePrices(server);
    }, 0);
    return () => clearTimeout(timer);
  }, [server, fetchLivePrices]);

  // Auto-refresh every 3 minutes when enabled and tab is visible
  useEffect(() => {
    if (!autoRefresh) return;
    const interval = setInterval(() => {
      if (typeof document === "undefined" || document.visibilityState === "visible") {
        void fetchLivePrices(server);
      }
    }, 180_000);
    return () => clearInterval(interval);
  }, [autoRefresh, server, fetchLivePrices]);

  const finderResults = useMemo(() => {
    const unitOptions: CraftingOptions = { ...options, quantity: 1 };
    return craftCatalog.map((item) =>
      calculateCraftingProfit(item, priceMap, unitOptions)
    );
  }, [craftCatalog, priceMap, options]);

  const refiningResults = useMemo(() => {
    const unitOptions: CraftingOptions = { ...options, quantity: 1 };
    return refiningCatalog.map((item) =>
      calculateCraftingProfit(item, priceMap, unitOptions)
    );
  }, [refiningCatalog, priceMap, options]);

  const handleSelectForCalculator = (item: ResolvedCraftItem) => {
    setSelectedCalcItem(item);
    setActiveTab("calculator");
  };

  const handleSelectCity = (city: CraftingCity) => {
    setOptions((prev) => ({ ...prev, craftCity: city }));
  };

  const handleAddToShoppingList = (item: ResolvedCraftItem, qty: number) => {
    setShoppingList((prev) => {
      const existing = prev.find((e) => e.item.id === item.id);
      if (existing) {
        return prev.map((e) =>
          e.item.id === item.id ? { ...e, quantity: e.quantity + qty } : e
        );
      }
      return [
        ...prev,
        {
          id: `${item.id}_${Date.now()}`,
          item,
          quantity: qty,
          options,
        },
      ];
    });
  };

  const tabs: Array<{
    id: ActiveTab;
    label: string;
    shortLabel: string;
    sublabel: string;
    icon: React.ReactNode;
  }> = [
    {
      id: "finder",
      label: "Cari Barang Cuan",
      shortLabel: "Cari Cuan",
      sublabel: "Live Market Semua Kota",
      icon: <TrendingUp className="w-4 h-4" />,
    },
    {
      id: "calculator",
      label: "Kalkulator Detail",
      shortLabel: "Kalkulator",
      sublabel: "Simulasi & Edit Harga",
      icon: <Calculator className="w-4 h-4" />,
    },
    {
      id: "refining",
      label: "Refining Semua Kota",
      shortLabel: "Refining +40%",
      sublabel: "Planks, Leather, Cloth, Bar, Stone",
      icon: <Layers className="w-4 h-4" />,
    },
    {
      id: "guide",
      label: "Panduan & Peta Kota",
      shortLabel: "Panduan Kota",
      sublabel: "Bonus 7 Kota & Strategi",
      icon: <Compass className="w-4 h-4" />,
    },
  ];

  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden">
      {/* Top Navbar */}
      <header className="sticky top-0 z-30 border-b border-slate-800/80 bg-[#090d16]/90 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 py-3 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-sky-500/30 to-amber-500/30 border border-sky-400/40 flex items-center justify-center shrink-0">
              <Shield className="w-4 h-4 sm:w-5 sm:h-5 text-sky-300" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <h1 className="text-sm sm:text-lg font-extrabold tracking-tight text-white truncate">
                  Albion Crafting Helper
                </h1>
                <span className="hidden md:inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-sky-500/15 text-sky-300 border border-sky-500/30 shrink-0">
                  <Hammer className="w-3 h-3" />
                  7 Kota + Black Market
                </span>
              </div>
              <p className="text-[11px] text-slate-400 truncate">
                Kota aktif: <strong className="text-amber-300">{options.craftCity}</strong> • Beli bahan tanpa gather
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setActiveTab("guide")}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-semibold text-slate-200 cursor-pointer transition-colors"
            >
              <BookOpen className="w-3.5 h-3.5 text-amber-400" />
              Panduan
            </button>
            <button
              type="button"
              onClick={() => setIsDrawerOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-amber-500/40 text-xs font-bold text-amber-300 cursor-pointer transition-colors"
            >
              <ShoppingCart className="w-4 h-4" />
              <span className="hidden sm:inline">Daftar Belanja</span>
              {shoppingList.length > 0 ? (
                <span className="px-1.5 py-0.5 rounded-full bg-amber-500 text-slate-950 text-[10px] font-extrabold leading-none">
                  {shoppingList.length}
                </span>
              ) : null}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-3 sm:px-6 py-4 sm:py-6 space-y-4 sm:space-y-6">
        <GlobalConfigBar
          server={server}
          onServerChange={setServer}
          options={options}
          onOptionsChange={setOptions}
          isLoadingPrices={isLoadingPrices}
          autoRefresh={autoRefresh}
          onAutoRefreshChange={setAutoRefresh}
          lastFetchedAt={lastFetchedAt}
          priceStatusText={priceStatusText}
          onRefreshPrices={() => fetchLivePrices(server)}
        />

        {/* Mobile-friendly 2x2 / 4-col Navigation Tabs */}
        <nav className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-2.5">
          {tabs.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2.5 px-3 sm:px-4 py-2.5 sm:py-3 rounded-2xl border text-left transition-all cursor-pointer ${
                  active
                    ? "bg-gradient-to-br from-sky-500/20 to-amber-500/10 border-sky-400/50 text-white shadow-lg shadow-sky-500/10"
                    : "bg-slate-900/60 border-slate-800/90 text-slate-400 hover:text-slate-200 hover:border-slate-700"
                }`}
              >
                <div
                  className={`p-1.5 sm:p-2 rounded-xl shrink-0 ${
                    active
                      ? "bg-sky-500/20 text-sky-300"
                      : "bg-slate-800/80 text-slate-400"
                  }`}
                >
                  {tab.icon}
                </div>
                <div className="min-w-0">
                  <div className="text-xs sm:text-sm font-bold truncate sm:hidden">
                    {tab.shortLabel}
                  </div>
                  <div className="text-xs sm:text-sm font-bold truncate hidden sm:block">
                    {tab.label}
                  </div>
                  <div className="text-[10px] sm:text-[11px] opacity-75 truncate">
                    {tab.sublabel}
                  </div>
                </div>
              </button>
            );
          })}
        </nav>

        {/* Active Tab View */}
        {activeTab === "finder" ? (
          <OpportunityFinder
            results={finderResults}
            craftCity={options.craftCity}
            useFocus={options.useFocus}
            isLoadingPrices={isLoadingPrices}
            onSelectForCalculator={handleSelectForCalculator}
            onAddToShoppingList={handleAddToShoppingList}
          />
        ) : null}

        {activeTab === "calculator" ? (
          <BatchCalculator
            catalog={fullCatalog}
            selectedItem={selectedCalcItem}
            onSelectItem={setSelectedCalcItem}
            priceMap={priceMap}
            options={options}
            onOptionsChange={setOptions}
            onAddToShoppingList={handleAddToShoppingList}
          />
        ) : null}

        {activeTab === "refining" ? (
          <RefiningLab
            refiningResults={refiningResults}
            craftCity={options.craftCity}
            useFocus={options.useFocus}
            onSelectForCalculator={handleSelectForCalculator}
            onAddToShoppingList={handleAddToShoppingList}
          />
        ) : null}

        {activeTab === "guide" ? (
          <CityCraftingGuide
            craftCity={options.craftCity}
            onSelectCity={handleSelectCity}
            onJumpToTab={(t) => setActiveTab(t)}
          />
        ) : null}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800/70 py-4 px-4 sm:px-6 text-center text-[11px] text-slate-500">
        Albion Online Crafting &amp; Refining Helper (All 7 Cities) • Harga live dari{" "}
        <a
          href="https://www.albion-online-data.com/"
          target="_blank"
          rel="noreferrer"
          className="text-sky-400 hover:underline"
        >
          Albion Online Data Project
        </a>
        .
      </footer>

      <ShoppingListDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        entries={shoppingList}
        priceMap={priceMap}
        globalOptions={options}
        onUpdateQty={(id, qty) =>
          setShoppingList((prev) =>
            prev.map((e) => (e.id === id ? { ...e, quantity: qty } : e))
          )
        }
        onRemoveEntry={(id) =>
          setShoppingList((prev) => prev.filter((e) => e.id !== id))
        }
        onClearAll={() => setShoppingList([])}
      />
    </div>
  );
}
