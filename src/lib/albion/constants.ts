import type { AlbionServerId, CityName, CraftingCategory, MaterialType, Tier } from "./types";

export const ALBION_SERVERS: Record<
  AlbionServerId,
  { id: AlbionServerId; label: string; shortLabel: string; apiBase: string; note: string }
> = {
  east: {
    id: "east",
    label: "Asia (East)",
    shortLabel: "Asia",
    apiBase: "https://east.albion-online-data.com",
    note: "Mayoritas pemain Indonesia main di server Asia.",
  },
  west: {
    id: "west",
    label: "Americas (West)",
    shortLabel: "Americas",
    apiBase: "https://west.albion-online-data.com",
    note: "Server global lama (ping lebih tinggi dari ID).",
  },
  europe: {
    id: "europe",
    label: "Europe",
    shortLabel: "Europe",
    apiBase: "https://europe.albion-online-data.com",
    note: "Server Eropa.",
  },
};

export const ROYAL_CITIES: CityName[] = [
  "Fort Sterling",
  "Lymhurst",
  "Bridgewatch",
  "Martlock",
  "Thetford",
];

export const ALL_MARKET_LOCATIONS: CityName[] = [
  "Fort Sterling",
  "Lymhurst",
  "Bridgewatch",
  "Martlock",
  "Thetford",
  "Caerleon",
  "Black Market",
];

export const CATEGORY_LABELS: Record<CraftingCategory, string> = {
  cloth_robe: "Cloth Robes (+15% FS)",
  plate_helmet: "Plate Helmets (+15% FS)",
  spear: "Spears (+15% FS)",
  hammer: "Hammers (+15% FS)",
  holy_staff: "Holy Staffs (+15% FS)",
  wood_refining: "Refining Planks (+40% FS)",
  bag_cape: "Bags & Capes (Laku Keras)",
};

export const TIER_NAMES: Record<Tier, string> = {
  2: "Novice's (T2)",
  3: "Journeyman's (T3)",
  4: "Adept's (T4)",
  5: "Expert's (T5)",
  6: "Master's (T6)",
  7: "Grandmaster's (T7)",
  8: "Elder's (T8)",
};

export const MATERIAL_NAMES: Record<MaterialType, Record<Tier, string>> = {
  WOOD: {
    2: "Birch Logs",
    3: "Chestnut Logs",
    4: "Pine Logs",
    5: "Cedar Logs",
    6: "Bloodoak Logs",
    7: "Ash Logs",
    8: "Whitewood Logs",
  },
  PLANKS: {
    2: "Birch Planks",
    3: "Chestnut Planks",
    4: "Pine Planks",
    5: "Cedar Planks",
    6: "Bloodoak Planks",
    7: "Ash Planks",
    8: "Whitewood Planks",
  },
  METALBAR: {
    2: "Copper Bar",
    3: "Bronze Bar",
    4: "Steel Bar",
    5: "Titanium Steel Bar",
    6: "Runite Steel Bar",
    7: "Meteorite Steel Bar",
    8: "Adamantium Steel Bar",
  },
  CLOTH: {
    2: "Simple Cloth",
    3: "Neat Cloth",
    4: "Fine Cloth",
    5: "Ornate Cloth",
    6: "Lavish Cloth",
    7: "Opulent Cloth",
    8: "Baroque Cloth",
  },
  LEATHER: {
    2: "Stiff Leather",
    3: "Thick Leather",
    4: "Worked Leather",
    5: "Cured Leather",
    6: "Hardened Leather",
    7: "Reinforced Leather",
    8: "Fortified Leather",
  },
};

export const JOURNAL_NAMES: Record<string, string> = {
  WARRIOR: "Blacksmith's Journal",
  MAGE: "Imbuer's Journal",
  HUNTER: "Fletcher's Journal",
  TOOLMAKER: "Tinker's Journal",
};

/** Exact journal fame capacity by tier */
export const JOURNAL_CAPACITY_BY_TIER: Record<number, number> = {
  4: 3600,
  5: 7200,
  6: 14400,
  7: 28380,
  8: 58590,
};

/** Base crafting fame per item before Premium (used to fill journals) */
export const BASE_CRAFTING_FAME: Record<
  number,
  { helmet_cape: number; chest_bag: number; weapon_1h: number; weapon_2h: number; refining: number }
> = {
  2: { helmet_cape: 30, chest_bag: 60, weapon_1h: 90, weapon_2h: 120, refining: 0 },
  3: { helmet_cape: 60, chest_bag: 120, weapon_1h: 180, weapon_2h: 240, refining: 0 },
  4: { helmet_cape: 180, chest_bag: 360, weapon_1h: 540, weapon_2h: 720, refining: 0 },
  5: { helmet_cape: 720, chest_bag: 1440, weapon_1h: 2160, weapon_2h: 2880, refining: 0 },
  6: { helmet_cape: 2160, chest_bag: 4320, weapon_1h: 6480, weapon_2h: 8640, refining: 0 },
  7: { helmet_cape: 5160, chest_bag: 10320, weapon_1h: 15480, weapon_2h: 20640, refining: 0 },
  8: { helmet_cape: 11160, chest_bag: 22320, weapon_1h: 33480, weapon_2h: 44640, refining: 0 },
};

/**
 * Albion Online constants:
 * - Royal city base production bonus: 18%
 * - Fort Sterling crafting specialty bonus: +15%
 * - Fort Sterling wood refining bonus: +40%
 * - Focus production bonus: +59%
 * - Market Setup Fee (Buy/Sell order): 2.5%
 * - Market Sales Tax: 4% (Premium), 8% (Non-Premium)
 * - Station Nutrition multiplier: 0.1125 * ItemValue
 */
export const ALBION_ECONOMY = {
  ROYAL_CITY_BASE_BONUS: 18,
  FS_CRAFT_LOCAL_BONUS: 15,
  FS_REFINING_LOCAL_BONUS: 40,
  FOCUS_BONUS: 59,
  SETUP_FEE_RATE: 0.025,
  TAX_RATE_PREMIUM: 0.04,
  TAX_RATE_NON_PREMIUM: 0.08,
  NUTRITION_PER_ITEM_VALUE: 0.1125,
};

export const REFINING_RATIOS: Record<Tier, { rawLogs: number; prevPlanks: number }> = {
  2: { rawLogs: 1, prevPlanks: 0 },
  3: { rawLogs: 2, prevPlanks: 1 },
  4: { rawLogs: 2, prevPlanks: 1 },
  5: { rawLogs: 3, prevPlanks: 1 },
  6: { rawLogs: 4, prevPlanks: 1 },
  7: { rawLogs: 5, prevPlanks: 1 },
  8: { rawLogs: 5, prevPlanks: 1 },
};
