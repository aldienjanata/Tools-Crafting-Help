"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  BookOpen,
  Calculator,
  Compass,
  Hammer,
  Shield,
  ShoppingCart,
  Trees,
  TrendingUp,
} from "lucide-react";
import { calculateCraftingProfit } from "@/lib/albion/calculator";
import {
  buildAllCraftCatalog,
  buildAllPlankRefiningCatalog,
  getAllRequiredItemIds,
} from "@/lib/albion/catalog";
import type {
  AlbionServerId,
  CraftingOptions,
  PriceMap,
  ResolvedCraftItem,
  ShoppingPlanEntry,
} from "@/lib/albion/types";
import { BatchCalculator } from "./BatchCalculator";
import { FortSterlingGuide } from "./FortSterlingGuide";
import { GlobalConfigBar } from "./GlobalConfigBar";
import { OpportunityFinder } from "./OpportunityFinder";
import { ShoppingListDrawer } from "./ShoppingListDrawer";
import { WoodRefiningLab } from "./WoodRefiningLab";

type ActiveTab = "finder" | "calculator" | "refining" | "guide";

const DEFAULT_OPTIONS: CraftingOptions = {
  hasPremium: true,
  useFocus: false,
  dailyBonusPercent: 0,
  stationFeePer100Nutrition: 400,
  materialBuyMode: "buy_order",
  materialSourceMode: "fort_sterling",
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
  const refiningCatalog = useMemo(() => buildAllPlankRefiningCatalog(), []);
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

  // Load saved preferences gently on client mount
  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        const savedServer = localStorage.getItem("fs_helper_server");
        if (
          savedServer === "east" ||
          savedServer === "west" ||
          savedServer === "europe"
        ) {
          setServer(savedServer);
        }
        const savedOpts = localStorage.getItem("fs_helper_options");
        if (savedOpts) {
          setOptions((prev) => ({ ...prev, ...JSON.parse(savedOpts) }));
        }
        const savedList = localStorage.getItem("fs_helper_shopping");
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
      localStorage.setItem("fs_helper_server", server);
      localStorage.setItem("fs_helper_options", JSON.stringify(options));
      localStorage.setItem("fs_helper_shopping", JSON.stringify(shoppingList));
    } catch {
      // ignore storage error
    }
  }, [server, options, shoppingList]);

  const fetchLivePrices = useCallback(
    async (targetServer: AlbionServerId) => {
      setIsLoadingPrices(true);
      setPriceStatusText("Mengambil harga live AODP...");

      try {
        // Split into 2 requests so query strings remain compact
        const midpoint = Math.ceil(allItemIds.length / 2);
        const batchA = allItemIds.slice(0, midpoint);
        const batchB = allItemIds.slice(midpoint);

        const responses = await Promise.all(
          [batchA, batchB]
            .filter((b) => b.length > 0)
            .map(async (batch) => {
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
        let foundTotal = 0;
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

        foundTotal = Object.keys(merged).length;
        setPriceMap(merged);
        setLastFetchedAt(new Date().toISOString());
        setPriceStatusText(
          hasError
            ? `Live (${foundTotal} item terdata, sebagian timeout)`
            : `Live (${foundTotal} item terdata)`
        );
      } catch {
        setPriceStatusText(
          "Gagal memuat AODP API — pakai mode edit harga manual di Kalkulator"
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
    sublabel: string;
    icon: React.ReactNode;
  }> = [
    {
      id: "finder",
      label: "Cari Barang Cuan",
      sublabel: "Live Market Scanner",
      icon: <TrendingUp className="w-4 h-4" />,
    },
    {
      id: "calculator",
      label: "Kalkulator Detail",
      sublabel: "Simulasi Batch & Edit Harga",
      icon: <Calculator className="w-4 h-4" />,
    },
    {
      id: "refining",
      label: "Refining Kayu FS (+40%)",
      sublabel: "Logs → Planks Fort Sterling",
      icon: <Trees className="w-4 h-4" />,
    },
    {
      id: "guide",
      label: "Panduan Pemula FS",
      sublabel: "Mulai Dari Mana & Jual Di Mana",
      icon: <Compass className="w-4 h-4" />,
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      {/* Top Navbar */}
      <header className="sticky top-0 z-30 border-b border-slate-800/80 bg-[#090d16]/85 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-500/30 to-amber-500/30 border border-sky-400/40 flex items-center justify-center shadow-lg shadow-sky-500/10">
              <Shield className="w-5 h-5 text-sky-300" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-base sm:text-lg font-extrabold tracking-tight text-white">
                  Fort Sterling Crafting Helper
                </h1>
                <span className="hidden sm:inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-sky-500/15 text-sky-300 border border-sky-500/30">
                  <Hammer className="w-3 h-3" />
                  Albion Online
                </span>
              </div>
              <p className="text-[11px] text-slate-400">
                Tools khusus crafter Fort Sterling: 100% beli bahan (tanpa gather) • Premium &amp; Live Market
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setActiveTab("guide")}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-semibold text-slate-200 cursor-pointer transition-colors"
            >
              <BookOpen className="w-3.5 h-3.5 text-amber-400" />
              Cara Mulai
            </button>
            <button
              type="button"
              onClick={() => setIsDrawerOpen(true)}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-amber-500/40 text-xs font-bold text-amber-300 cursor-pointer transition-colors relative"
            >
              <ShoppingCart className="w-4 h-4" />
              <span>Daftar Belanja</span>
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
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 space-y-6">
        {/* Global Controls */}
        <GlobalConfigBar
          server={server}
          onServerChange={setServer}
          options={options}
          onOptionsChange={setOptions}
          isLoadingPrices={isLoadingPrices}
          lastFetchedAt={lastFetchedAt}
          priceStatusText={priceStatusText}
          onRefreshPrices={() => fetchLivePrices(server)}
        />

        {/* Navigation Tabs */}
        <nav className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
          {tabs.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-3 px-4 py-3 rounded-2xl border text-left transition-all cursor-pointer ${
                  active
                    ? "bg-gradient-to-br from-sky-500/20 to-amber-500/10 border-sky-400/50 text-white shadow-lg shadow-sky-500/10"
                    : "bg-slate-900/60 border-slate-800/90 text-slate-400 hover:text-slate-200 hover:border-slate-700"
                }`}
              >
                <div
                  className={`p-2 rounded-xl shrink-0 ${
                    active
                      ? "bg-sky-500/20 text-sky-300"
                      : "bg-slate-800/80 text-slate-400"
                  }`}
                >
                  {tab.icon}
                </div>
                <div className="min-w-0">
                  <div className="text-xs sm:text-sm font-bold truncate">
                    {tab.label}
                  </div>
                  <div className="text-[11px] opacity-75 truncate">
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
          <WoodRefiningLab
            refiningResults={refiningResults}
            useFocus={options.useFocus}
            onSelectForCalculator={handleSelectForCalculator}
            onAddToShoppingList={handleAddToShoppingList}
          />
        ) : null}

        {activeTab === "guide" ? (
          <FortSterlingGuide onJumpToTab={(t) => setActiveTab(t)} />
        ) : null}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800/70 py-4 px-4 sm:px-6 text-center text-[11px] text-slate-500">
        Fort Sterling Crafting Helper • Data harga live dari{" "}
        <a
          href="https://www.albion-online-data.com/"
          target="_blank"
          rel="noreferrer"
          className="text-sky-400 hover:underline"
        >
          Albion Online Data Project
        </a>{" "}
        • Ikon item dari Render API resmi Albion Online.
      </footer>

      {/* Shopping List Drawer */}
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
