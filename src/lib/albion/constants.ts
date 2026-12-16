import type {
  AlbionServerId,
  CityName,
  CraftingCategory,
  CraftingCity,
  MaterialType,
  Tier,
} from "./types";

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
    note: "Server global lama.",
  },
  europe: {
    id: "europe",
    label: "Europe",
    shortLabel: "Europe",
    apiBase: "https://europe.albion-online-data.com",
    note: "Server Eropa.",
  },
};

export const ROYAL_CITIES: CraftingCity[] = [
  "Fort Sterling",
  "Martlock",
  "Lymhurst",
  "Bridgewatch",
  "Thetford",
];

export const ALL_CRAFT_CITIES: CraftingCity[] = [
  "Fort Sterling",
  "Martlock",
  "Lymhurst",
  "Bridgewatch",
  "Thetford",
  "Caerleon",
  "Brecilien",
];

export const ALL_MARKET_LOCATIONS: CityName[] = [
  "Fort Sterling",
  "Martlock",
  "Lymhurst",
  "Bridgewatch",
  "Thetford",
  "Caerleon",
  "Black Market",
  "Brecilien",
];

export const CITY_SPECIALTIES: Record<
  CraftingCity,
  {
    refining: string;
    crafting: string[];
    zoneType: string;
    accentColor: string;
  }
> = {
  "Fort Sterling": {
    refining: "Wood → Planks (+40%)",
    crafting: ["Cloth Robes", "Plate Helmets", "Spears", "Hammers", "Holy Staffs"],
    zoneType: "Royal (Aman)",
    accentColor: "sky",
  },
  Martlock: {
    refining: "Hide → Leather (+40%)",
    crafting: ["Axes", "Quarterstaffs", "Frost Staffs", "Plate Shoes", "Off-hands"],
    zoneType: "Royal (Aman)",
    accentColor: "blue",
  },
  Lymhurst: {
    refining: "Fiber → Cloth (+40%)",
    crafting: ["Swords", "Bows", "Arcane Staffs", "Leather Hoods", "Leather Shoes"],
    zoneType: "Royal (Aman)",
    accentColor: "emerald",
  },
  Bridgewatch: {
    refining: "Stone → Stone Blocks (+40%)",
    crafting: ["Crossbows", "Daggers", "Cursed Staffs", "Plate Armor", "Cloth Sandals"],
    zoneType: "Royal (Aman)",
    accentColor: "amber",
  },
  Thetford: {
    refining: "Ore → Metal Bars (+40%)",
    crafting: ["Maces", "Nature Staffs", "Fire Staffs", "Leather Armor", "Cloth Cowls"],
    zoneType: "Royal (Aman)",
    accentColor: "purple",
  },
  Caerleon: {
    refining: "Tidak ada bonus refining",
    crafting: ["War Gloves", "Shapeshifter", "Tools & Gathering", "Food"],
    zoneType: "Red Zone",
    accentColor: "rose",
  },
  Brecilien: {
    refining: "Tidak ada bonus refining",
    crafting: ["Bags", "Capes", "Potions"],
    zoneType: "Mists City",
    accentColor: "teal",
  },
};

export const CATEGORY_LABELS: Record<CraftingCategory, string> = {
  cloth_robe: "Cloth Robes (FS)",
  plate_helmet: "Plate Helmets (FS)",
  spear: "Spears (FS)",
  hammer: "Hammers (FS)",
  holy_staff: "Holy Staffs (FS)",
  axe_frost: "Axes & Frost (Martlock)",
  sword_bow: "Swords & Bows (Lymhurst)",
  dagger_xbow: "Daggers, Xbow & Cursed (Bridgewatch)",
  mace_fire_nature: "Maces, Fire & Nature (Thetford)",
  armor_other: "Armor Kota Lain (Leather/Plate/Shoes)",
  offhand: "Off-hands (Martlock)",
  war_gloves: "War Gloves (Caerleon)",
  bag_cape: "Bags & Capes (Brecilien)",
  refining: "Refining Bahan (+40%)",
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
  ORE: {
    2: "Copper Ore",
    3: "Tin Ore",
    4: "Iron Ore",
    5: "Titanium Ore",
    6: "Runite Ore",
    7: "Meteorite Ore",
    8: "Adamantium Ore",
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
  FIBER: {
    2: "Cotton",
    3: "Flax",
    4: "Hemp",
    5: "Skyflower",
    6: "Amberleaf Cotton",
    7: "Sunflax",
    8: "Ghost Hemp",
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
  HIDE: {
    2: "Rugged Hide",
    3: "Thin Hide",
    4: "Medium Hide",
    5: "Heavy Hide",
    6: "Robust Hide",
    7: "Thick Hide",
    8: "Resilient Hide",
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
  ROCK: {
    2: "Limestone",
    3: "Sandstone",
    4: "Travertine",
    5: "Granite",
    6: "Slate",
    7: "Basalt",
    8: "Marble",
  },
  STONEBLOCK: {
    2: "Limestone Block",
    3: "Sandstone Block",
    4: "Travertine Block",
    5: "Granite Block",
    6: "Slate Block",
    7: "Basalt Block",
    8: "Marble Block",
  },
};

export const JOURNAL_NAMES: Record<string, string> = {
  WARRIOR: "Blacksmith's Journal",
  MAGE: "Imbuer's Journal",
  HUNTER: "Fletcher's Journal",
  TOOLMAKER: "Tinker's Journal",
};

export const JOURNAL_CAPACITY_BY_TIER: Record<number, number> = {
  4: 3600,
  5: 7200,
  6: 14400,
  7: 28380,
  8: 58590,
};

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

export const ALBION_ECONOMY = {
  ROYAL_CITY_BASE_BONUS: 18,
  CRAFT_LOCAL_BONUS: 15,
  REFINING_LOCAL_BONUS: 40,
  FOCUS_BONUS: 59,
  SETUP_FEE_RATE: 0.025,
  TAX_RATE_PREMIUM: 0.04,
  TAX_RATE_NON_PREMIUM: 0.08,
  NUTRITION_PER_ITEM_VALUE: 0.1125,
};

export const REFINING_RATIOS: Record<Tier, { rawQty: number; prevRefinedQty: number }> = {
  2: { rawQty: 1, prevRefinedQty: 0 },
  3: { rawQty: 2, prevRefinedQty: 1 },
  4: { rawQty: 2, prevRefinedQty: 1 },
  5: { rawQty: 3, prevRefinedQty: 1 },
  6: { rawQty: 4, prevRefinedQty: 1 },
  7: { rawQty: 5, prevRefinedQty: 1 },
  8: { rawQty: 5, prevRefinedQty: 1 },
};
