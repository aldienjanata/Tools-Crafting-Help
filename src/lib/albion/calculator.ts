import { ALBION_ECONOMY, ROYAL_CITIES } from "./constants";
import type {
  AodpPriceEntry,
  CraftCalculationResult,
  CraftingOptions,
  MaterialCostDetail,
  PriceMap,
  ResolvedCraftItem,
} from "./types";

export function getPriceAgeHours(dateStr?: string): number | null {
  if (!dateStr || dateStr.startsWith("0001-")) return null;
  const parsed = Date.parse(dateStr.endsWith("Z") ? dateStr : `${dateStr}Z`);
  if (Number.isNaN(parsed)) return null;
  const diffMs = Date.now() - parsed;
  return Math.max(0, diffMs / (1000 * 60 * 60));
}

export function formatPriceAge(hours: number | null): string {
  if (hours === null) return "Belum ada data";
  if (hours < 1) return `${Math.max(1, Math.round(hours * 60))}m lalu`;
  if (hours < 24) return `${Math.round(hours)}j lalu`;
  return `${Math.round(hours / 24)}h lalu`;
}

export function calculateRRR(
  localBonusPercent: number,
  useFocus: boolean,
  dailyBonusPercent: 0 | 10 | 20
): { totalProductionBonus: number; rrr: number; rrrPercent: number } {
  const totalProductionBonus =
    ALBION_ECONOMY.ROYAL_CITY_BASE_BONUS +
    localBonusPercent +
    (useFocus ? ALBION_ECONOMY.FOCUS_BONUS : 0) +
    dailyBonusPercent;

  const rrr = totalProductionBonus / (100 + totalProductionBonus);
  return {
    totalProductionBonus,
    rrr,
    rrrPercent: rrr * 100,
  };
}

function getCityEntry(
  priceMap: PriceMap,
  itemId: string,
  city: string
): AodpPriceEntry | undefined {
  return priceMap[itemId]?.[city];
}

function pickMaterialPrice(
  priceMap: PriceMap,
  itemId: string,
  options: CraftingOptions,
  manualOverrides?: Record<string, number>
): {
  unitPrice: number;
  sourceCity: string;
  priceDate: string;
  isEstimatedOrMissing: boolean;
} {
  if (manualOverrides && manualOverrides[itemId] !== undefined && manualOverrides[itemId] > 0) {
    return {
      unitPrice: manualOverrides[itemId],
      sourceCity: "Manual",
      priceDate: new Date().toISOString(),
      isEstimatedOrMissing: false,
    };
  }

  const candidateCities =
    options.materialSourceMode === "fort_sterling"
      ? ["Fort Sterling"]
      : ROYAL_CITIES;

  let bestPrice = Infinity;
  let bestCity = "Fort Sterling";
  let bestDate = "";
  let estimated = false;

  for (const city of candidateCities) {
    const entry = getCityEntry(priceMap, itemId, city);
    if (!entry) continue;

    if (options.materialBuyMode === "buy_order") {
      if (entry.buy_price_max > 0) {
        const effective = Math.round(
          entry.buy_price_max * (1 + ALBION_ECONOMY.SETUP_FEE_RATE)
        );
        if (effective < bestPrice) {
          bestPrice = effective;
          bestCity = city;
          bestDate = entry.buy_price_min_date || entry.sell_price_min_date;
          estimated = false;
        }
      } else if (entry.sell_price_min > 0 && bestPrice === Infinity) {
        // Fallback estimate if buy order isn't recorded
        bestPrice = Math.round(entry.sell_price_min * 0.88);
        bestCity = city;
        bestDate = entry.sell_price_min_date;
        estimated = true;
      }
    } else {
      if (entry.sell_price_min > 0 && entry.sell_price_min < bestPrice) {
        bestPrice = entry.sell_price_min;
        bestCity = city;
        bestDate = entry.sell_price_min_date;
        estimated = false;
      }
    }
  }

  if (bestPrice === Infinity) {
    return {
      unitPrice: 0,
      sourceCity: candidateCities[0],
      priceDate: "",
      isEstimatedOrMissing: true,
    };
  }

  return {
    unitPrice: bestPrice,
    sourceCity: bestCity,
    priceDate: bestDate,
    isEstimatedOrMissing: estimated,
  };
}

function pickSellPrice(
  priceMap: PriceMap,
  itemId: string,
  options: CraftingOptions,
  manualSellOverride?: number
): {
  unitPrice: number;
  sellCity: string;
  priceDate: string;
  isMissing: boolean;
} {
  if (manualSellOverride !== undefined && manualSellOverride > 0) {
    return {
      unitPrice: manualSellOverride,
      sellCity:
        options.sellDestination === "best_all" || options.sellDestination === "best_royal"
          ? "Manual"
          : options.sellDestination,
      priceDate: new Date().toISOString(),
      isMissing: false,
    };
  }

  let candidateCities: string[];
  if (options.sellDestination === "best_all") {
    candidateCities = [...ROYAL_CITIES, "Caerleon", "Black Market"];
  } else if (options.sellDestination === "best_royal") {
    candidateCities = [...ROYAL_CITIES];
  } else {
    candidateCities = [options.sellDestination];
  }

  let bestPrice = 0;
  let bestCity = candidateCities[0];
  let bestDate = "";

  for (const city of candidateCities) {
    const entry = getCityEntry(priceMap, itemId, city);
    if (!entry) continue;

    // On Black Market, instant sell to BM buy orders is the standard reliable price
    const rawPrice =
      city === "Black Market"
        ? options.sellMode === "instant_sell"
          ? entry.buy_price_max
          : entry.sell_price_min > 0
            ? entry.sell_price_min
            : entry.buy_price_max
        : options.sellMode === "instant_sell"
          ? entry.buy_price_max
          : entry.sell_price_min;

    const rawDate =
      options.sellMode === "instant_sell" || city === "Black Market"
        ? entry.buy_price_min_date || entry.sell_price_min_date
        : entry.sell_price_min_date;

    if (rawPrice > bestPrice) {
      bestPrice = rawPrice;
      bestCity = city;
      bestDate = rawDate;
    }
  }

  return {
    unitPrice: bestPrice,
    sellCity: bestCity,
    priceDate: bestDate,
    isMissing: bestPrice <= 0,
  };
}

export function estimateFocusCostPerUnit(
  item: ResolvedCraftItem,
  specLevel: number
): number {
  // Approximate base focus cost at 0 spec scales with Item Value
  const baseFocus =
    item.slotType === "refining"
      ? Math.max(12, Math.round(item.itemValue * 1.45))
      : Math.max(40, Math.round(item.itemValue * 0.9));
  // Each spec level adds ~250 Focus Cost Efficiency (FCE); 10,000 FCE halves cost
  const fce = Math.max(0, Math.min(100, specLevel)) * 280;
  return Math.max(5, Math.round(baseFocus * Math.pow(0.5, fce / 10000)));
}

export function calculateCraftingProfit(
  item: ResolvedCraftItem,
  priceMap: PriceMap,
  options: CraftingOptions,
  overrides?: {
    materialPrices?: Record<string, number>;
    sellPrice?: number;
  }
): CraftCalculationResult {
  const quantity = Math.max(1, Math.floor(options.quantity || 1));
  const { totalProductionBonus, rrr, rrrPercent } = calculateRRR(
    item.localBonusPercent,
    options.useFocus,
    options.dailyBonusPercent
  );

  const effectiveFactor = 1 - rrr;

  let upfrontMaterialSilver = 0;
  let effectiveMaterialCost = 0;
  let hasMissingPrices = false;
  let oldestHours: number | null = null;

  const trackAge = (dateStr: string) => {
    const h = getPriceAgeHours(dateStr);
    if (h !== null && (oldestHours === null || h > oldestHours)) {
      oldestHours = h;
    }
  };

  const materials: MaterialCostDetail[] = item.materials.map((mat) => {
    const picked = pickMaterialPrice(
      priceMap,
      mat.itemId,
      options,
      overrides?.materialPrices
    );
    if (picked.unitPrice <= 0) {
      hasMissingPrices = true;
    }
    trackAge(picked.priceDate);

    const upfrontQtyTotal = mat.quantity * quantity;
    const effectiveQtyPerCraft = mat.quantity * effectiveFactor;
    const effectiveQtyTotal = upfrontQtyTotal * effectiveFactor;

    const upfrontCapitalTotal = Math.round(upfrontQtyTotal * picked.unitPrice);
    const effectiveCostTotal = Math.round(effectiveQtyTotal * picked.unitPrice);

    upfrontMaterialSilver += upfrontCapitalTotal;
    effectiveMaterialCost += effectiveCostTotal;

    return {
      itemId: mat.itemId,
      label: mat.label,
      quantityPerCraft: mat.quantity,
      upfrontQuantityTotal: upfrontQtyTotal,
      effectiveQuantityPerCraft: effectiveQtyPerCraft,
      effectiveQuantityTotal: effectiveQtyTotal,
      unitPrice: picked.unitPrice,
      sourceCity: picked.sourceCity,
      priceDate: picked.priceDate,
      isEstimatedOrMissing: picked.isEstimatedOrMissing || picked.unitPrice <= 0,
      effectiveCostTotal,
      upfrontCapitalTotal,
    };
  });

  // Station Usage Fee = ItemValue * 0.1125 * (FeePer100 / 100) * quantity
  const stationFeeTotal = Math.round(
    item.itemValue *
      ALBION_ECONOMY.NUTRITION_PER_ITEM_VALUE *
      (Math.max(0, options.stationFeePer100Nutrition) / 100) *
      quantity
  );

  // Sell price & market taxes
  const sellPicked = pickSellPrice(priceMap, item.id, options, overrides?.sellPrice);
  if (sellPicked.isMissing) {
    hasMissingPrices = true;
  }
  trackAge(sellPicked.priceDate);

  const marketTaxPercent = options.hasPremium
    ? ALBION_ECONOMY.TAX_RATE_PREMIUM * 100
    : ALBION_ECONOMY.TAX_RATE_NON_PREMIUM * 100;

  const isInstant = options.sellMode === "instant_sell";
  const setupFeePercent = isInstant ? 0 : ALBION_ECONOMY.SETUP_FEE_RATE * 100;

  const grossRevenueTotal = Math.round(sellPicked.unitPrice * quantity);
  const totalMarketFees = Math.round(
    grossRevenueTotal * ((marketTaxPercent + setupFeePercent) / 100)
  );
  const netRevenueTotal = grossRevenueTotal - totalMarketFees;

  // Journals
  let journalFilledCount = 0;
  let journalBonusTotal = 0;
  if (
    options.includeJournals &&
    item.emptyJournalId &&
    item.fullJournalId &&
    item.journalCapacity &&
    item.baseFame > 0
  ) {
    journalFilledCount = (item.baseFame * quantity) / item.journalCapacity;
    const emptyEntry = getCityEntry(priceMap, item.emptyJournalId, "Fort Sterling");
    const fullEntry = getCityEntry(priceMap, item.fullJournalId, "Fort Sterling");
    const emptyCost =
      emptyEntry?.sell_price_min || emptyEntry?.buy_price_max || 0;
    const fullSell =
      fullEntry?.sell_price_min || fullEntry?.buy_price_max || 0;
    if (emptyCost > 0 && fullSell > 0) {
      const taxRate =
        (marketTaxPercent + ALBION_ECONOMY.SETUP_FEE_RATE * 100) / 100;
      const profitPerJournal = fullSell * (1 - taxRate) - emptyCost;
      if (profitPerJournal > 0) {
        journalBonusTotal = Math.round(profitPerJournal * journalFilledCount);
      }
    }
  }

  const totalCost = effectiveMaterialCost + stationFeeTotal;
  const netProfitTotal = netRevenueTotal + journalBonusTotal - totalCost;
  const netProfitPerUnit = Math.round(netProfitTotal / quantity);

  const profitMarginPercent =
    grossRevenueTotal > 0 ? (netProfitTotal / grossRevenueTotal) * 100 : 0;
  const roiPercent = totalCost > 0 ? (netProfitTotal / totalCost) * 100 : 0;

  const estimatedFocusPerUnit = options.useFocus
    ? estimateFocusCostPerUnit(item, options.focusSpecLevel)
    : 0;
  const totalFocusUsed = estimatedFocusPerUnit * quantity;
  const silverPerFocus =
    totalFocusUsed > 0 ? Math.round(netProfitTotal / totalFocusUsed) : 0;

  return {
    item,
    rrrPercent,
    totalProductionBonus,
    materials,
    upfrontMaterialSilver,
    effectiveMaterialCost,
    stationFeeTotal,
    journalBonusTotal,
    journalFilledCount,
    sellCity: sellPicked.sellCity,
    sellUnitPrice: sellPicked.unitPrice,
    sellPriceDate: sellPicked.priceDate,
    grossRevenueTotal,
    marketTaxPercent,
    setupFeePercent,
    totalMarketFees,
    netRevenueTotal,
    netProfitTotal,
    netProfitPerUnit,
    profitMarginPercent,
    roiPercent,
    estimatedFocusPerUnit,
    totalFocusUsed,
    silverPerFocus,
    hasMissingPrices,
    oldestPriceHours: oldestHours,
  };
}
