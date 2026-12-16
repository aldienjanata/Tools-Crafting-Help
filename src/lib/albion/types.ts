export type AlbionServerId = "east" | "west" | "europe";

export type CityName =
  | "Fort Sterling"
  | "Lymhurst"
  | "Bridgewatch"
  | "Martlock"
  | "Thetford"
  | "Caerleon"
  | "Brecilien"
  | "Black Market";

export type CraftingCategory =
  | "cloth_robe"
  | "plate_helmet"
  | "spear"
  | "hammer"
  | "holy_staff"
  | "bag_cape"
  | "wood_refining";

export type MaterialType = "PLANKS" | "METALBAR" | "CLOTH" | "LEATHER" | "WOOD";

export type JournalType = "WARRIOR" | "MAGE" | "HUNTER" | "TOOLMAKER";

export type Tier = 2 | 3 | 4 | 5 | 6 | 7 | 8;
export type Enchantment = 0 | 1 | 2 | 3;

export interface MaterialRequirement {
  /** Base item key e.g. PLANKS, METALBAR, CLOTH, LEATHER, WOOD */
  materialType: MaterialType;
  /** Tier of the required material */
  tier: Tier;
  /** Enchantment of the material (matches item enchantment for crafting/refining) */
  enchantment: Enchantment;
  /** Quantity required per 1 craft BEFORE RRR */
  quantity: number;
  /** Friendly English/Indonesian material name */
  label: string;
}

export interface CraftableItemDef {
  /** Base key without tier or enchantment, e.g. ARMOR_CLOTH_SET2 */
  baseKey: string;
  name: string;
  category: CraftingCategory;
  station: string;
  slotType: "helmet_cape" | "chest_bag" | "weapon_1h" | "weapon_2h" | "refining";
  isFortSterlingBonus: boolean;
  /** +15 for FS craft bonus, +40 for FS plank refining, 0 for non-bonus */
  localBonusPercent: number;
  journalType?: JournalType;
  /** Base recipe builder for a given tier & enchantment */
  materials: Array<{
    materialType: MaterialType;
    tierOffset: 0 | -1;
    quantity: number;
  }>;
  /** Short practical note in Indonesian for the player */
  tipId: string;
  /** Where this item usually sells best */
  bestMarketsHint: string;
  /** Liquidity rating 1-5 */
  liquidity: 1 | 2 | 3 | 4 | 5;
}

export interface ResolvedCraftItem {
  /** Exact AODP Item ID e.g. T4_ARMOR_CLOTH_SET2@1 */
  id: string;
  /** Render icon ID (same as id) */
  iconId: string;
  baseKey: string;
  name: string;
  displayName: string;
  tier: Tier;
  enchantment: Enchantment;
  category: CraftingCategory;
  station: string;
  slotType: CraftableItemDef["slotType"];
  isFortSterlingBonus: boolean;
  localBonusPercent: number;
  itemValue: number;
  baseFame: number;
  journalType?: JournalType;
  emptyJournalId?: string;
  fullJournalId?: string;
  journalCapacity?: number;
  materials: Array<MaterialRequirement & { itemId: string }>;
  tipId: string;
  bestMarketsHint: string;
  liquidity: 1 | 2 | 3 | 4 | 5;
}

export interface AodpPriceEntry {
  item_id: string;
  city: string;
  quality: number;
  sell_price_min: number;
  sell_price_min_date: string;
  sell_price_max: number;
  sell_price_max_date: string;
  buy_price_min: number;
  buy_price_min_date: string;
  buy_price_max: number;
  buy_price_max_date: string;
}

export type PriceMap = Record<string, Record<string, AodpPriceEntry>>;

export type MaterialBuyMode = "buy_order" | "instant_buy";
export type MaterialSourceMode = "fort_sterling" | "cheapest_royal";
export type SellMode = "sell_order" | "instant_sell";
export type SellDestinationMode =
  | "best_all"
  | "best_royal"
  | "Fort Sterling"
  | "Caerleon"
  | "Black Market";

export interface CraftingOptions {
  hasPremium: boolean;
  useFocus: boolean;
  dailyBonusPercent: 0 | 10 | 20;
  stationFeePer100Nutrition: number;
  materialBuyMode: MaterialBuyMode;
  materialSourceMode: MaterialSourceMode;
  sellMode: SellMode;
  sellDestination: SellDestinationMode;
  includeJournals: boolean;
  quantity: number;
  /** Base focus cost estimate override if user wants; otherwise estimated */
  focusSpecLevel: number; // 0 to 100
}

export interface MaterialCostDetail {
  itemId: string;
  label: string;
  quantityPerCraft: number;
  upfrontQuantityTotal: number;
  effectiveQuantityPerCraft: number;
  effectiveQuantityTotal: number;
  unitPrice: number;
  sourceCity: string;
  priceDate: string;
  isEstimatedOrMissing: boolean;
  effectiveCostTotal: number;
  upfrontCapitalTotal: number;
}

export interface CraftCalculationResult {
  item: ResolvedCraftItem;
  rrrPercent: number;
  totalProductionBonus: number;
  materials: MaterialCostDetail[];
  /** Total upfront silver needed to buy materials before RRR refunds come back */
  upfrontMaterialSilver: number;
  /** Effective net material cost after RRR returns */
  effectiveMaterialCost: number;
  stationFeeTotal: number;
  journalBonusTotal: number;
  journalFilledCount: number;
  sellCity: string;
  sellUnitPrice: number;
  sellPriceDate: string;
  grossRevenueTotal: number;
  marketTaxPercent: number;
  setupFeePercent: number;
  totalMarketFees: number;
  netRevenueTotal: number;
  netProfitTotal: number;
  netProfitPerUnit: number;
  profitMarginPercent: number;
  roiPercent: number;
  estimatedFocusPerUnit: number;
  totalFocusUsed: number;
  silverPerFocus: number;
  hasMissingPrices: boolean;
  oldestPriceHours: number | null;
}

export interface ShoppingPlanEntry {
  id: string;
  item: ResolvedCraftItem;
  quantity: number;
  options: CraftingOptions;
}
