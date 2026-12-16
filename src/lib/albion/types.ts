export type AlbionServerId = "east" | "west" | "europe";

export type CraftingCity =
  | "Fort Sterling"
  | "Martlock"
  | "Lymhurst"
  | "Bridgewatch"
  | "Thetford"
  | "Caerleon"
  | "Brecilien";

export type CityName = CraftingCity | "Black Market";

export type CraftingCategory =
  | "cloth_robe"
  | "plate_helmet"
  | "spear"
  | "hammer"
  | "holy_staff"
  | "axe_frost"
  | "sword_bow"
  | "dagger_xbow"
  | "mace_fire_nature"
  | "armor_other"
  | "offhand"
  | "war_gloves"
  | "bag_cape"
  | "refining";

export type MaterialType =
  | "PLANKS"
  | "METALBAR"
  | "CLOTH"
  | "LEATHER"
  | "STONEBLOCK"
  | "WOOD"
  | "HIDE"
  | "FIBER"
  | "ORE"
  | "ROCK";

export type JournalType = "WARRIOR" | "MAGE" | "HUNTER" | "TOOLMAKER";

export type Tier = 2 | 3 | 4 | 5 | 6 | 7 | 8;
export type Enchantment = 0 | 1 | 2 | 3;

export interface MaterialRequirement {
  materialType: MaterialType;
  tier: Tier;
  enchantment: Enchantment;
  quantity: number;
  label: string;
}

export interface CraftableItemDef {
  baseKey: string;
  name: string;
  category: CraftingCategory;
  station: string;
  slotType: "helmet_cape" | "chest_bag" | "weapon_1h" | "weapon_2h" | "refining";
  /** The city that grants local production bonus (+15% craft or +40% refine) */
  bonusCity: CraftingCity;
  bonusPercent: 15 | 40;
  journalType?: JournalType;
  materials: Array<{
    materialType: MaterialType;
    tierOffset: 0 | -1;
    quantity: number;
  }>;
  tipId: string;
  bestMarketsHint: string;
  liquidity: 1 | 2 | 3 | 4 | 5;
}

export interface ResolvedCraftItem {
  id: string;
  iconId: string;
  baseKey: string;
  name: string;
  displayName: string;
  tier: Tier;
  enchantment: Enchantment;
  category: CraftingCategory;
  station: string;
  slotType: CraftableItemDef["slotType"];
  bonusCity: CraftingCity;
  bonusPercent: 15 | 40;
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
export type MaterialSourceMode = "craft_city" | "cheapest_royal";
export type SellMode = "sell_order" | "instant_sell";
export type SellDestinationMode =
  | "best_all"
  | "best_royal"
  | "craft_city"
  | CityName;

export interface CraftingOptions {
  craftCity: CraftingCity;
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
  focusSpecLevel: number;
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
  isCityBonusActive: boolean;
  activeLocalBonusPercent: number;
  rrrPercent: number;
  totalProductionBonus: number;
  materials: MaterialCostDetail[];
  upfrontMaterialSilver: number;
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
