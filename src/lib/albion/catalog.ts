import {
  BASE_CRAFTING_FAME,
  JOURNAL_CAPACITY_BY_TIER,
  MATERIAL_NAMES,
  REFINING_RATIOS,
  TIER_NAMES,
} from "./constants";
import type {
  CraftableItemDef,
  Enchantment,
  MaterialType,
  ResolvedCraftItem,
  Tier,
} from "./types";

export const CRAFTABLE_ITEM_DEFS: CraftableItemDef[] = [
  // === CLOTH ROBES (+15% Fort Sterling Bonus) ===
  {
    baseKey: "ARMOR_CLOTH_SET1",
    name: "Scholar Robe",
    category: "cloth_robe",
    station: "Mage's Tower",
    slotType: "chest_bag",
    isFortSterlingBonus: true,
    localBonusPercent: 15,
    journalType: "MAGE",
    materials: [{ materialType: "CLOTH", tierOffset: 0, quantity: 16 }],
    tipId:
      "Murah, cuma butuh 1 bahan (Cloth), sangat laku di Royal Cities & Black Market untuk build caster/healer.",
    bestMarketsHint: "Black Market, Fort Sterling, Lymhurst",
    liquidity: 5,
  },
  {
    baseKey: "ARMOR_CLOTH_SET2",
    name: "Cleric Robe",
    category: "cloth_robe",
    station: "Mage's Tower",
    slotType: "chest_bag",
    isFortSterlingBonus: true,
    localBonusPercent: 15,
    journalType: "MAGE",
    materials: [{ materialType: "CLOTH", tierOffset: 0, quantity: 16 }],
    tipId:
      "Salah satu robe paling populer di Albion (PvP, PvE, ZvZ, Solo). Cepat laku di hampir semua kota!",
    bestMarketsHint: "Semua Royal Cities & Black Market",
    liquidity: 5,
  },
  {
    baseKey: "ARMOR_CLOTH_SET3",
    name: "Mage Robe",
    category: "cloth_robe",
    station: "Mage's Tower",
    slotType: "chest_bag",
    isFortSterlingBonus: true,
    localBonusPercent: 15,
    journalType: "MAGE",
    materials: [{ materialType: "CLOTH", tierOffset: 0, quantity: 16 }],
    tipId:
      "Sering dipakai DPS PvP (purge shield). Margin kadang lebih tinggi dari Cleric Robe di T6–T8.",
    bestMarketsHint: "Caerleon, Fort Sterling, Black Market",
    liquidity: 4,
  },

  // === PLATE HELMETS (+15% Fort Sterling Bonus) ===
  {
    baseKey: "HEAD_PLATE_SET1",
    name: "Soldier Helmet",
    category: "plate_helmet",
    station: "Warrior's Forge",
    slotType: "helmet_cape",
    isFortSterlingBonus: true,
    localBonusPercent: 15,
    journalType: "WARRIOR",
    materials: [{ materialType: "METALBAR", tierOffset: 0, quantity: 8 }],
    tipId:
      "Cuma butuh 8 Metal Bar! Modal kecil, gampang buat naikin spec Warrior Helmet, sangat laris di BM & Royal.",
    bestMarketsHint: "Black Market, Fort Sterling, Bridgewatch",
    liquidity: 5,
  },
  {
    baseKey: "HEAD_PLATE_SET2",
    name: "Knight Helmet",
    category: "plate_helmet",
    station: "Warrior's Forge",
    slotType: "helmet_cape",
    isFortSterlingBonus: true,
    localBonusPercent: 15,
    journalType: "WARRIOR",
    materials: [{ materialType: "METALBAR", tierOffset: 0, quantity: 8 }],
    tipId:
      "Wajib buat ZvZ & tank (anti-CC displacement). Laris di kota guild ZvZ seperti Fort Sterling & Lymhurst.",
    bestMarketsHint: "Fort Sterling, Lymhurst, Black Market",
    liquidity: 4,
  },
  {
    baseKey: "HEAD_PLATE_SET3",
    name: "Guardian Helmet",
    category: "plate_helmet",
    station: "Warrior's Forge",
    slotType: "helmet_cape",
    isFortSterlingBonus: true,
    localBonusPercent: 15,
    journalType: "WARRIOR",
    materials: [{ materialType: "METALBAR", tierOffset: 0, quantity: 8 }],
    tipId:
      "Meta PvP solo/small-scale/mists (shield + cleanse bleed). Perputaran cepat dan margin stabil.",
    bestMarketsHint: "Brecilien, Caerleon, Fort Sterling, BM",
    liquidity: 5,
  },

  // === SPEARS (+15% Fort Sterling Bonus) ===
  {
    baseKey: "MAIN_SPEAR",
    name: "Spear (1H)",
    category: "spear",
    station: "Hunter's Lodge",
    slotType: "weapon_1h",
    isFortSterlingBonus: true,
    localBonusPercent: 15,
    journalType: "HUNTER",
    materials: [
      { materialType: "PLANKS", tierOffset: 0, quantity: 16 },
      { materialType: "METALBAR", tierOffset: 0, quantity: 8 },
    ],
    tipId:
      "Senjata solo PvP/Mists/Corrupted sangat populer! Pakai 16 Planks (bisa refine sendiri di FS!).",
    bestMarketsHint: "Brecilien, Caerleon, Black Market, FS",
    liquidity: 5,
  },
  {
    baseKey: "2H_SPEAR",
    name: "Pike",
    category: "spear",
    station: "Hunter's Lodge",
    slotType: "weapon_2h",
    isFortSterlingBonus: true,
    localBonusPercent: 15,
    journalType: "HUNTER",
    materials: [
      { materialType: "PLANKS", tierOffset: 0, quantity: 20 },
      { materialType: "METALBAR", tierOffset: 0, quantity: 12 },
    ],
    tipId:
      "Lebih cocok untuk Black Market mass crafting atau cek harga sell order sebelum craft banyak.",
    bestMarketsHint: "Black Market",
    liquidity: 3,
  },
  {
    baseKey: "2H_GLAIVE",
    name: "Glaive",
    category: "spear",
    station: "Hunter's Lodge",
    slotType: "weapon_2h",
    isFortSterlingBonus: true,
    localBonusPercent: 15,
    journalType: "HUNTER",
    materials: [
      { materialType: "METALBAR", tierOffset: 0, quantity: 20 },
      { materialType: "PLANKS", tierOffset: 0, quantity: 12 },
    ],
    tipId:
      "Niche PvP/ganking fling. Selalu cek volume penjualan / BM buy order sebelum produksi besar.",
    bestMarketsHint: "Black Market, Caerleon",
    liquidity: 3,
  },

  // === HAMMERS (+15% Fort Sterling Bonus) ===
  {
    baseKey: "MAIN_HAMMER",
    name: "Hammer (1H)",
    category: "hammer",
    station: "Warrior's Forge",
    slotType: "weapon_1h",
    isFortSterlingBonus: true,
    localBonusPercent: 15,
    journalType: "WARRIOR",
    materials: [{ materialType: "METALBAR", tierOffset: 0, quantity: 24 }],
    tipId:
      "Stun tank 1H. Paling sering menguntungkan lewat Black Market karena permintaan Royal lebih sedikit.",
    bestMarketsHint: "Black Market",
    liquidity: 3,
  },
  {
    baseKey: "2H_HAMMER",
    name: "Great Hammer",
    category: "hammer",
    station: "Warrior's Forge",
    slotType: "weapon_2h",
    isFortSterlingBonus: true,
    localBonusPercent: 15,
    journalType: "WARRIOR",
    materials: [
      { materialType: "METALBAR", tierOffset: 0, quantity: 20 },
      { materialType: "CLOTH", tierOffset: 0, quantity: 12 },
    ],
    tipId:
      "Populer buat small-scale / ZvZ CC & ganking. T4.1–T6.1 sering laku di Royal & BM.",
    bestMarketsHint: "Fort Sterling, Caerleon, Black Market",
    liquidity: 4,
  },
  {
    baseKey: "2H_POLEHAMMER",
    name: "Polehammer",
    category: "hammer",
    station: "Warrior's Forge",
    slotType: "weapon_2h",
    isFortSterlingBonus: true,
    localBonusPercent: 15,
    journalType: "WARRIOR",
    materials: [
      { materialType: "METALBAR", tierOffset: 0, quantity: 20 },
      { materialType: "CLOTH", tierOffset: 0, quantity: 12 },
    ],
    tipId:
      "Senjata tank PvP arena/small-scale/Hg. Cek harga BM & Fort Sterling sebelum craft.",
    bestMarketsHint: "Black Market, Fort Sterling",
    liquidity: 3,
  },

  // === HOLY STAFFS (+15% Fort Sterling Bonus) ===
  {
    baseKey: "MAIN_HOLYSTAFF",
    name: "Holy Staff (1H)",
    category: "holy_staff",
    station: "Mage's Tower",
    slotType: "weapon_1h",
    isFortSterlingBonus: true,
    localBonusPercent: 15,
    journalType: "MAGE",
    materials: [
      { materialType: "PLANKS", tierOffset: 0, quantity: 16 },
      { materialType: "CLOTH", tierOffset: 0, quantity: 8 },
    ],
    tipId:
      "Healer wajib PvE/PvP/Ava! Pakai 16 Planks + 8 Cloth, dua-duanya dekat dengan ekonomi Fort Sterling.",
    bestMarketsHint: "Semua Royal Cities, Brecilien, BM",
    liquidity: 5,
  },
  {
    baseKey: "2H_HOLYSTAFF",
    name: "Great Holy Staff",
    category: "holy_staff",
    station: "Mage's Tower",
    slotType: "weapon_2h",
    isFortSterlingBonus: true,
    localBonusPercent: 15,
    journalType: "MAGE",
    materials: [
      { materialType: "PLANKS", tierOffset: 0, quantity: 20 },
      { materialType: "CLOTH", tierOffset: 0, quantity: 12 },
    ],
    tipId:
      "Healer favorit group dungeon & PvP kecil. Perputaran sangat bagus di T4–T6.",
    bestMarketsHint: "Fort Sterling, Lymhurst, Black Market",
    liquidity: 4,
  },
  {
    baseKey: "2H_DIVINESTAFF",
    name: "Divine Staff",
    category: "holy_staff",
    station: "Mage's Tower",
    slotType: "weapon_2h",
    isFortSterlingBonus: true,
    localBonusPercent: 15,
    journalType: "MAGE",
    materials: [
      { materialType: "PLANKS", tierOffset: 0, quantity: 20 },
      { materialType: "CLOTH", tierOffset: 0, quantity: 12 },
    ],
    tipId:
      "Healer PvE static/group/HCE. T5–T7 sering dicari di Royal Cities.",
    bestMarketsHint: "Fort Sterling, Black Market",
    liquidity: 3,
  },

  // === POPULAR NON-FS STAPLES (Laku di FS & BM) ===
  {
    baseKey: "BAG",
    name: "Bag",
    category: "bag_cape",
    station: "Toolmaker",
    slotType: "chest_bag",
    isFortSterlingBonus: false,
    localBonusPercent: 0,
    journalType: "TOOLMAKER",
    materials: [
      { materialType: "CLOTH", tierOffset: 0, quantity: 8 },
      { materialType: "LEATHER", tierOffset: 0, quantity: 8 },
    ],
    tipId:
      "Walau bukan bonus FS (bonusnya di semua kota +18% saja), Bag T4–T6 sangat cepat laku untuk fame/BM!",
    bestMarketsHint: "Black Market, Fort Sterling, Semua Kota",
    liquidity: 5,
  },
  {
    baseKey: "CAPE",
    name: "Cape",
    category: "bag_cape",
    station: "Toolmaker",
    slotType: "helmet_cape",
    isFortSterlingBonus: false,
    localBonusPercent: 0,
    journalType: "TOOLMAKER",
    materials: [
      { materialType: "CLOTH", tierOffset: 0, quantity: 4 },
      { materialType: "LEATHER", tierOffset: 0, quantity: 4 },
    ],
    tipId:
      "Modal super ringan (8 bahan). Bagus untuk isi Black Market atau bahan bikin Fort Sterling Cape!",
    bestMarketsHint: "Black Market, Fort Sterling",
    liquidity: 5,
  },
];

export function getResourceItemId(
  materialType: MaterialType,
  tier: Tier,
  enchantment: Enchantment
): string {
  if (enchantment === 0) {
    return `T${tier}_${materialType}`;
  }
  return `T${tier}_${materialType}_LEVEL${enchantment}@${enchantment}`;
}

export function getGearItemId(
  baseKey: string,
  tier: Tier,
  enchantment: Enchantment
): string {
  if (enchantment === 0) {
    return `T${tier}_${baseKey}`;
  }
  return `T${tier}_${baseKey}@${enchantment}`;
}

export function getJournalIds(
  journalType: string | undefined,
  tier: Tier
): { emptyId?: string; fullId?: string; capacity?: number } {
  if (!journalType || tier < 4) return {};
  return {
    emptyId: `T${tier}_JOURNAL_${journalType}_EMPTY`,
    fullId: `T${tier}_JOURNAL_${journalType}_FULL`,
    capacity: JOURNAL_CAPACITY_BY_TIER[tier],
  };
}

/**
 * Base Item Value per refined material unit:
 * T4=16, T5=32, T6=64, T7=128, T8=256 (doubled per enchantment).
 */
export function getUnitMaterialItemValue(tier: Tier, enchantment: Enchantment): number {
  const baseByTier: Record<Tier, number> = {
    2: 4,
    3: 8,
    4: 16,
    5: 32,
    6: 64,
    7: 128,
    8: 256,
  };
  return baseByTier[tier] * Math.pow(2, enchantment);
}

export function resolveCraftableItem(
  def: CraftableItemDef,
  tier: Tier,
  enchantment: Enchantment
): ResolvedCraftItem {
  const id = getGearItemId(def.baseKey, tier, enchantment);
  const totalMaterials = def.materials.reduce((acc, m) => acc + m.quantity, 0);
  const itemValue = totalMaterials * getUnitMaterialItemValue(tier, enchantment);
  const baseFameSlot = BASE_CRAFTING_FAME[tier]?.[def.slotType] ?? 0;
  const baseFame = baseFameSlot * Math.pow(2, enchantment);
  const journal = getJournalIds(def.journalType, tier);

  const materials = def.materials.map((m) => {
    const matTier = (tier + m.tierOffset) as Tier;
    return {
      materialType: m.materialType,
      tier: matTier,
      enchantment,
      quantity: m.quantity,
      label: `${MATERIAL_NAMES[m.materialType][matTier]}${enchantment > 0 ? `.${enchantment}` : ""}`,
      itemId: getResourceItemId(m.materialType, matTier, enchantment),
    };
  });

  const enchantSuffix = enchantment > 0 ? `.${enchantment}` : "";
  return {
    id,
    iconId: id,
    baseKey: def.baseKey,
    name: def.name,
    displayName: `${def.name} T${tier}${enchantSuffix}`,
    tier,
    enchantment,
    category: def.category,
    station: def.station,
    slotType: def.slotType,
    isFortSterlingBonus: def.isFortSterlingBonus,
    localBonusPercent: def.localBonusPercent,
    itemValue,
    baseFame,
    journalType: def.journalType,
    emptyJournalId: journal.emptyId,
    fullJournalId: journal.fullId,
    journalCapacity: journal.capacity,
    materials,
    tipId: def.tipId,
    bestMarketsHint: def.bestMarketsHint,
    liquidity: def.liquidity,
  };
}

export function resolvePlankRefiningItem(
  tier: Tier,
  enchantment: Enchantment
): ResolvedCraftItem {
  const effectiveEnchant: Enchantment = tier <= 3 ? 0 : enchantment;
  const ratio = REFINING_RATIOS[tier];
  const id = getResourceItemId("PLANKS", tier, effectiveEnchant);
  const materials = [
    {
      materialType: "WOOD" as MaterialType,
      tier,
      enchantment: effectiveEnchant,
      quantity: ratio.rawLogs,
      label: `${MATERIAL_NAMES.WOOD[tier]}${effectiveEnchant > 0 ? `.${effectiveEnchant}` : ""}`,
      itemId: getResourceItemId("WOOD", tier, effectiveEnchant),
    },
  ];

  if (ratio.prevPlanks > 0 && tier > 2) {
    const prevTier = (tier - 1) as Tier;
    const prevEnchant: Enchantment = prevTier <= 3 ? 0 : effectiveEnchant;
    materials.push({
      materialType: "PLANKS",
      tier: prevTier,
      enchantment: prevEnchant,
      quantity: ratio.prevPlanks,
      label: `${MATERIAL_NAMES.PLANKS[prevTier]}${prevEnchant > 0 ? `.${prevEnchant}` : ""}`,
      itemId: getResourceItemId("PLANKS", prevTier, prevEnchant),
    });
  }

  const enchantSuffix = effectiveEnchant > 0 ? `.${effectiveEnchant}` : "";
  const plankName = MATERIAL_NAMES.PLANKS[tier];
  return {
    id,
    iconId: id,
    baseKey: "PLANKS",
    name: plankName,
    displayName: `${plankName} (T${tier}${enchantSuffix})`,
    tier,
    enchantment: effectiveEnchant,
    category: "wood_refining",
    station: "Lumbermill (Fort Sterling)",
    slotType: "refining",
    isFortSterlingBonus: true,
    localBonusPercent: 40,
    itemValue: getUnitMaterialItemValue(tier, effectiveEnchant),
    baseFame: 0,
    materials,
    tipId:
      tier === 4
        ? "Paling aman & cepat laku untuk pemula kaya silver! Beli Pine Logs di Lymhurst/FS, refine di Fort Sterling (+40% bonus)."
        : `Refine ${TIER_NAMES[tier]} Planks di Fort Sterling mendapat +40% bonus produksi (36.7% RRR tanpa Focus, ~53.9% dengan Focus).`,
    bestMarketsHint: "Fort Sterling, Lymhurst, Martlock, Thetford",
    liquidity: tier <= 6 ? 5 : 4,
  };
}

export function buildAllCraftCatalog(
  tiers: Tier[] = [4, 5, 6, 7],
  enchants: Enchantment[] = [0, 1, 2]
): ResolvedCraftItem[] {
  const list: ResolvedCraftItem[] = [];
  for (const def of CRAFTABLE_ITEM_DEFS) {
    for (const tier of tiers) {
      for (const enchant of enchants) {
        list.push(resolveCraftableItem(def, tier, enchant));
      }
    }
  }
  return list;
}

export function buildAllPlankRefiningCatalog(): ResolvedCraftItem[] {
  const list: ResolvedCraftItem[] = [];
  const tiers: Tier[] = [3, 4, 5, 6, 7, 8];
  for (const tier of tiers) {
    const enchants: Enchantment[] = tier <= 3 ? [0] : [0, 1, 2, 3];
    for (const enchant of enchants) {
      list.push(resolvePlankRefiningItem(tier, enchant));
    }
  }
  return list;
}

export function getAllRequiredItemIds(items: ResolvedCraftItem[]): string[] {
  const ids = new Set<string>();
  for (const item of items) {
    ids.add(item.id);
    for (const mat of item.materials) {
      ids.add(mat.itemId);
    }
    if (item.emptyJournalId) ids.add(item.emptyJournalId);
    if (item.fullJournalId) ids.add(item.fullJournalId);
  }
  return Array.from(ids);
}
