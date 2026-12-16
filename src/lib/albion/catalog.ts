import {
  BASE_CRAFTING_FAME,
  JOURNAL_CAPACITY_BY_TIER,
  MATERIAL_NAMES,
  REFINING_RATIOS,
} from "./constants";
import type {
  CraftableItemDef,
  CraftingCity,
  Enchantment,
  MaterialType,
  ResolvedCraftItem,
  Tier,
} from "./types";

export const CRAFTABLE_ITEM_DEFS: CraftableItemDef[] = [
  // ================= FORT STERLING (+15%) =================
  {
    baseKey: "ARMOR_CLOTH_SET1",
    name: "Scholar Robe",
    category: "cloth_robe",
    station: "Mage's Tower",
    slotType: "chest_bag",
    bonusCity: "Fort Sterling",
    bonusPercent: 15,
    journalType: "MAGE",
    materials: [{ materialType: "CLOTH", tierOffset: 0, quantity: 16 }],
    tipId: "Murah, cuma butuh 16 Cloth, laris di Royal Cities & Black Market.",
    bestMarketsHint: "Black Market, Fort Sterling, Lymhurst",
    liquidity: 5,
  },
  {
    baseKey: "ARMOR_CLOTH_SET2",
    name: "Cleric Robe",
    category: "cloth_robe",
    station: "Mage's Tower",
    slotType: "chest_bag",
    bonusCity: "Fort Sterling",
    bonusPercent: 15,
    journalType: "MAGE",
    materials: [{ materialType: "CLOTH", tierOffset: 0, quantity: 16 }],
    tipId: "Salah satu robe paling populer di Albion (PvP/PvE/ZvZ). Cepat laku di semua kota!",
    bestMarketsHint: "Semua Royal Cities & Black Market",
    liquidity: 5,
  },
  {
    baseKey: "ARMOR_CLOTH_SET3",
    name: "Mage Robe",
    category: "cloth_robe",
    station: "Mage's Tower",
    slotType: "chest_bag",
    bonusCity: "Fort Sterling",
    bonusPercent: 15,
    journalType: "MAGE",
    materials: [{ materialType: "CLOTH", tierOffset: 0, quantity: 16 }],
    tipId: "Meta DPS PvP (purge shield). Margin sering bagus di T6–T7.",
    bestMarketsHint: "Caerleon, Fort Sterling, Black Market",
    liquidity: 4,
  },
  {
    baseKey: "HEAD_PLATE_SET1",
    name: "Soldier Helmet",
    category: "plate_helmet",
    station: "Warrior's Forge",
    slotType: "helmet_cape",
    bonusCity: "Fort Sterling",
    bonusPercent: 15,
    journalType: "WARRIOR",
    materials: [{ materialType: "METALBAR", tierOffset: 0, quantity: 8 }],
    tipId: "Cuma butuh 8 Metal Bar! Modal ringan & sangat laris di BM dan Royal.",
    bestMarketsHint: "Black Market, Fort Sterling, Bridgewatch",
    liquidity: 5,
  },
  {
    baseKey: "HEAD_PLATE_SET2",
    name: "Knight Helmet",
    category: "plate_helmet",
    station: "Warrior's Forge",
    slotType: "helmet_cape",
    bonusCity: "Fort Sterling",
    bonusPercent: 15,
    journalType: "WARRIOR",
    materials: [{ materialType: "METALBAR", tierOffset: 0, quantity: 8 }],
    tipId: "Helmet wajib ZvZ & tank. Laris di kota besar seperti FS & Lymhurst.",
    bestMarketsHint: "Fort Sterling, Lymhurst, Black Market",
    liquidity: 4,
  },
  {
    baseKey: "HEAD_PLATE_SET3",
    name: "Guardian Helmet",
    category: "plate_helmet",
    station: "Warrior's Forge",
    slotType: "helmet_cape",
    bonusCity: "Fort Sterling",
    bonusPercent: 15,
    journalType: "WARRIOR",
    materials: [{ materialType: "METALBAR", tierOffset: 0, quantity: 8 }],
    tipId: "Meta solo/small-scale PvP & Mists. Perputaran sangat cepat.",
    bestMarketsHint: "Brecilien, Caerleon, Fort Sterling, BM",
    liquidity: 5,
  },
  {
    baseKey: "MAIN_SPEAR",
    name: "Spear (1H)",
    category: "spear",
    station: "Hunter's Lodge",
    slotType: "weapon_1h",
    bonusCity: "Fort Sterling",
    bonusPercent: 15,
    journalType: "HUNTER",
    materials: [
      { materialType: "PLANKS", tierOffset: 0, quantity: 16 },
      { materialType: "METALBAR", tierOffset: 0, quantity: 8 },
    ],
    tipId: "Senjata solo PvP/Mists populer; memakai 16 Planks (bisa refine di FS).",
    bestMarketsHint: "Brecilien, Caerleon, Black Market, FS",
    liquidity: 5,
  },
  {
    baseKey: "2H_SPEAR",
    name: "Pike",
    category: "spear",
    station: "Hunter's Lodge",
    slotType: "weapon_2h",
    bonusCity: "Fort Sterling",
    bonusPercent: 15,
    journalType: "HUNTER",
    materials: [
      { materialType: "PLANKS", tierOffset: 0, quantity: 20 },
      { materialType: "METALBAR", tierOffset: 0, quantity: 12 },
    ],
    tipId: "Cocok untuk Black Market mass crafting.",
    bestMarketsHint: "Black Market",
    liquidity: 3,
  },
  {
    baseKey: "2H_GLAIVE",
    name: "Glaive",
    category: "spear",
    station: "Hunter's Lodge",
    slotType: "weapon_2h",
    bonusCity: "Fort Sterling",
    bonusPercent: 15,
    journalType: "HUNTER",
    materials: [
      { materialType: "METALBAR", tierOffset: 0, quantity: 20 },
      { materialType: "PLANKS", tierOffset: 0, quantity: 12 },
    ],
    tipId: "Niche ganking/PvP. Cek volume atau BM buy order sebelum craft banyak.",
    bestMarketsHint: "Black Market, Caerleon",
    liquidity: 3,
  },
  {
    baseKey: "MAIN_HAMMER",
    name: "Hammer (1H)",
    category: "hammer",
    station: "Warrior's Forge",
    slotType: "weapon_1h",
    bonusCity: "Fort Sterling",
    bonusPercent: 15,
    journalType: "WARRIOR",
    materials: [{ materialType: "METALBAR", tierOffset: 0, quantity: 24 }],
    tipId: "Stun tank 1H. Umumnya lebih cuan dikirim ke Black Market.",
    bestMarketsHint: "Black Market",
    liquidity: 3,
  },
  {
    baseKey: "2H_HAMMER",
    name: "Great Hammer",
    category: "hammer",
    station: "Warrior's Forge",
    slotType: "weapon_2h",
    bonusCity: "Fort Sterling",
    bonusPercent: 15,
    journalType: "WARRIOR",
    materials: [
      { materialType: "METALBAR", tierOffset: 0, quantity: 20 },
      { materialType: "CLOTH", tierOffset: 0, quantity: 12 },
    ],
    tipId: "Populer buat CC small-scale & ganking. T4.1–T6.1 cukup likuid.",
    bestMarketsHint: "Fort Sterling, Caerleon, Black Market",
    liquidity: 4,
  },
  {
    baseKey: "2H_POLEHAMMER",
    name: "Polehammer",
    category: "hammer",
    station: "Warrior's Forge",
    slotType: "weapon_2h",
    bonusCity: "Fort Sterling",
    bonusPercent: 15,
    journalType: "WARRIOR",
    materials: [
      { materialType: "METALBAR", tierOffset: 0, quantity: 20 },
      { materialType: "CLOTH", tierOffset: 0, quantity: 12 },
    ],
    tipId: "Tank PvP arena & small-scale.",
    bestMarketsHint: "Black Market, Fort Sterling",
    liquidity: 3,
  },
  {
    baseKey: "MAIN_HOLYSTAFF",
    name: "Holy Staff (1H)",
    category: "holy_staff",
    station: "Mage's Tower",
    slotType: "weapon_1h",
    bonusCity: "Fort Sterling",
    bonusPercent: 15,
    journalType: "MAGE",
    materials: [
      { materialType: "PLANKS", tierOffset: 0, quantity: 16 },
      { materialType: "CLOTH", tierOffset: 0, quantity: 8 },
    ],
    tipId: "Healer wajib PvE/PvP. Sangat laku di hampir semua kota.",
    bestMarketsHint: "Semua Royal Cities, Brecilien, BM",
    liquidity: 5,
  },
  {
    baseKey: "2H_HOLYSTAFF",
    name: "Great Holy Staff",
    category: "holy_staff",
    station: "Mage's Tower",
    slotType: "weapon_2h",
    bonusCity: "Fort Sterling",
    bonusPercent: 15,
    journalType: "MAGE",
    materials: [
      { materialType: "PLANKS", tierOffset: 0, quantity: 20 },
      { materialType: "CLOTH", tierOffset: 0, quantity: 12 },
    ],
    tipId: "Healer favorit group dungeon & PvP kecil.",
    bestMarketsHint: "Fort Sterling, Lymhurst, Black Market",
    liquidity: 4,
  },
  {
    baseKey: "2H_DIVINESTAFF",
    name: "Divine Staff",
    category: "holy_staff",
    station: "Mage's Tower",
    slotType: "weapon_2h",
    bonusCity: "Fort Sterling",
    bonusPercent: 15,
    journalType: "MAGE",
    materials: [
      { materialType: "PLANKS", tierOffset: 0, quantity: 20 },
      { materialType: "CLOTH", tierOffset: 0, quantity: 12 },
    ],
    tipId: "Healer PvE static/group/HCE.",
    bestMarketsHint: "Fort Sterling, Black Market",
    liquidity: 3,
  },

  // ================= MARTLOCK (+15%) =================
  {
    baseKey: "MAIN_AXE",
    name: "Battleaxe (1H)",
    category: "axe_frost",
    station: "Warrior's Forge",
    slotType: "weapon_1h",
    bonusCity: "Martlock",
    bonusPercent: 15,
    journalType: "WARRIOR",
    materials: [
      { materialType: "METALBAR", tierOffset: 0, quantity: 16 },
      { materialType: "PLANKS", tierOffset: 0, quantity: 8 },
    ],
    tipId: "Raja solo PvE/Mists! Salah satu senjata paling cepat terjual di seluruh Albion.",
    bestMarketsHint: "Brecilien, Martlock, Fort Sterling, BM",
    liquidity: 5,
  },
  {
    baseKey: "2H_AXE",
    name: "Greataxe",
    category: "axe_frost",
    station: "Warrior's Forge",
    slotType: "weapon_2h",
    bonusCity: "Martlock",
    bonusPercent: 15,
    journalType: "WARRIOR",
    materials: [
      { materialType: "METALBAR", tierOffset: 0, quantity: 20 },
      { materialType: "PLANKS", tierOffset: 0, quantity: 12 },
    ],
    tipId: "Favorit farming fame solo/group dungeon.",
    bestMarketsHint: "Martlock, Black Market",
    liquidity: 4,
  },
  {
    baseKey: "MAIN_FROSTSTAFF",
    name: "Frost Staff (1H)",
    category: "axe_frost",
    station: "Mage's Tower",
    slotType: "weapon_1h",
    bonusCity: "Martlock",
    bonusPercent: 15,
    journalType: "MAGE",
    materials: [
      { materialType: "PLANKS", tierOffset: 0, quantity: 16 },
      { materialType: "METALBAR", tierOffset: 0, quantity: 8 },
    ],
    tipId: "Populer untuk ganking & PvP kecil.",
    bestMarketsHint: "Martlock, Caerleon, Black Market",
    liquidity: 4,
  },
  {
    baseKey: "SHOES_PLATE_SET1",
    name: "Soldier Boots",
    category: "armor_other",
    station: "Warrior's Forge",
    slotType: "helmet_cape",
    bonusCity: "Martlock",
    bonusPercent: 15,
    journalType: "WARRIOR",
    materials: [{ materialType: "METALBAR", tierOffset: 0, quantity: 8 }],
    tipId: "Sepatu sejuta umat (Wanderlust)! Super laris di semua kota & Black Market.",
    bestMarketsHint: "Semua Kota & Black Market",
    liquidity: 5,
  },
  {
    baseKey: "OFF_SHIELD",
    name: "Shield (Off-hand)",
    category: "offhand",
    station: "Warrior's Forge",
    slotType: "helmet_cape",
    bonusCity: "Martlock",
    bonusPercent: 15,
    journalType: "WARRIOR",
    materials: [
      { materialType: "PLANKS", tierOffset: 0, quantity: 4 },
      { materialType: "METALBAR", tierOffset: 0, quantity: 4 },
    ],
    tipId: "Modal sangat murah (8 bahan), laku keras di BM & Royal.",
    bestMarketsHint: "Black Market, Martlock",
    liquidity: 5,
  },
  {
    baseKey: "OFF_TORCH",
    name: "Torch (Off-hand)",
    category: "offhand",
    station: "Hunter's Lodge",
    slotType: "helmet_cape",
    bonusCity: "Martlock",
    bonusPercent: 15,
    journalType: "HUNTER",
    materials: [
      { materialType: "PLANKS", tierOffset: 0, quantity: 4 },
      { materialType: "CLOTH", tierOffset: 0, quantity: 4 },
    ],
    tipId: "Off-hand wajib pengguna Battleaxe, Spear, 1H Dagger! Cepat laku.",
    bestMarketsHint: "Brecilien, Semua Royal, BM",
    liquidity: 5,
  },
  {
    baseKey: "OFF_BOOK",
    name: "Tome of Spells (Off-hand)",
    category: "offhand",
    station: "Mage's Tower",
    slotType: "helmet_cape",
    bonusCity: "Martlock",
    bonusPercent: 15,
    journalType: "MAGE",
    materials: [
      { materialType: "CLOTH", tierOffset: 0, quantity: 4 },
      { materialType: "LEATHER", tierOffset: 0, quantity: 4 },
    ],
    tipId: "Off-hand favorit mage & healer.",
    bestMarketsHint: "Semua Royal & Black Market",
    liquidity: 4,
  },

  // ================= LYMHURST (+15%) =================
  {
    baseKey: "MAIN_SWORD",
    name: "Broadsword (1H)",
    category: "sword_bow",
    station: "Warrior's Forge",
    slotType: "weapon_1h",
    bonusCity: "Lymhurst",
    bonusPercent: 15,
    journalType: "WARRIOR",
    materials: [
      { materialType: "METALBAR", tierOffset: 0, quantity: 16 },
      { materialType: "LEATHER", tierOffset: 0, quantity: 8 },
    ],
    tipId: "Cepat laku di Black Market & duel/solo.",
    bestMarketsHint: "Black Market, Lymhurst",
    liquidity: 4,
  },
  {
    baseKey: "2H_CLAYMORE",
    name: "Claymore",
    category: "sword_bow",
    station: "Warrior's Forge",
    slotType: "weapon_2h",
    bonusCity: "Lymhurst",
    bonusPercent: 15,
    journalType: "WARRIOR",
    materials: [
      { materialType: "METALBAR", tierOffset: 0, quantity: 20 },
      { materialType: "LEATHER", tierOffset: 0, quantity: 12 },
    ],
    tipId: "Populer di 1v1 / Corrupted Dungeon / BM.",
    bestMarketsHint: "Lymhurst, Caerleon, Black Market",
    liquidity: 4,
  },
  {
    baseKey: "2H_BOW",
    name: "Bow",
    category: "sword_bow",
    station: "Hunter's Lodge",
    slotType: "weapon_2h",
    bonusCity: "Lymhurst",
    bonusPercent: 15,
    journalType: "HUNTER",
    materials: [{ materialType: "PLANKS", tierOffset: 0, quantity: 32 }],
    tipId: "Cuma butuh 32 Planks! Mudah dihitung & cepat laku.",
    bestMarketsHint: "Lymhurst, Brecilien, BM",
    liquidity: 5,
  },
  {
    baseKey: "2H_LONGBOW",
    name: "Longbow",
    category: "sword_bow",
    station: "Hunter's Lodge",
    slotType: "weapon_2h",
    bonusCity: "Lymhurst",
    bonusPercent: 15,
    journalType: "HUNTER",
    materials: [{ materialType: "PLANKS", tierOffset: 0, quantity: 32 }],
    tipId: "AoE PvE & ZvZ DPS murah.",
    bestMarketsHint: "Lymhurst, Black Market",
    liquidity: 4,
  },
  {
    baseKey: "HEAD_LEATHER_SET2",
    name: "Hunter Hood",
    category: "armor_other",
    station: "Hunter's Lodge",
    slotType: "helmet_cape",
    bonusCity: "Lymhurst",
    bonusPercent: 15,
    journalType: "HUNTER",
    materials: [{ materialType: "LEATHER", tierOffset: 0, quantity: 8 }],
    tipId: "Hood paling meta untuk solo PvP/reflect! Laku keras di mana-mana.",
    bestMarketsHint: "Brecilien, Caerleon, Semua Royal",
    liquidity: 5,
  },
  {
    baseKey: "SHOES_LEATHER_SET3",
    name: "Assassin Shoes",
    category: "armor_other",
    station: "Hunter's Lodge",
    slotType: "helmet_cape",
    bonusCity: "Lymhurst",
    bonusPercent: 15,
    journalType: "HUNTER",
    materials: [{ materialType: "LEATHER", tierOffset: 0, quantity: 8 }],
    tipId: "Modal kecil (8 Leather), meta CD/PvP & ganking.",
    bestMarketsHint: "Caerleon, Lymhurst, Black Market",
    liquidity: 4,
  },

  // ================= BRIDGEWATCH (+15%) =================
  {
    baseKey: "MAIN_DAGGER",
    name: "Dagger (1H)",
    category: "dagger_xbow",
    station: "Hunter's Lodge",
    slotType: "weapon_1h",
    bonusCity: "Bridgewatch",
    bonusPercent: 15,
    journalType: "HUNTER",
    materials: [
      { materialType: "METALBAR", tierOffset: 0, quantity: 12 },
      { materialType: "LEATHER", tierOffset: 0, quantity: 12 },
    ],
    tipId: "Populer untuk 1v1 & PvE boss melt.",
    bestMarketsHint: "Bridgewatch, Caerleon, BM",
    liquidity: 4,
  },
  {
    baseKey: "2H_DAGGERPAIR",
    name: "Dagger Pair",
    category: "dagger_xbow",
    station: "Hunter's Lodge",
    slotType: "weapon_2h",
    bonusCity: "Bridgewatch",
    bonusPercent: 15,
    journalType: "HUNTER",
    materials: [
      { materialType: "METALBAR", tierOffset: 0, quantity: 16 },
      { materialType: "LEATHER", tierOffset: 0, quantity: 16 },
    ],
    tipId: "Senjata burst one-shot PvP & ganking.",
    bestMarketsHint: "Caerleon, Bridgewatch, Black Market",
    liquidity: 4,
  },
  {
    baseKey: "2H_CROSSBOW",
    name: "Crossbow",
    category: "dagger_xbow",
    station: "Hunter's Lodge",
    slotType: "weapon_2h",
    bonusCity: "Bridgewatch",
    bonusPercent: 15,
    journalType: "HUNTER",
    materials: [
      { materialType: "PLANKS", tierOffset: 0, quantity: 20 },
      { materialType: "METALBAR", tierOffset: 0, quantity: 12 },
    ],
    tipId: "Cocok untuk Black Market & PvP ganking.",
    bestMarketsHint: "Black Market, Bridgewatch",
    liquidity: 3,
  },
  {
    baseKey: "MAIN_CURSEDSTAFF",
    name: "Cursed Staff (1H)",
    category: "dagger_xbow",
    station: "Mage's Tower",
    slotType: "weapon_1h",
    bonusCity: "Bridgewatch",
    bonusPercent: 15,
    journalType: "MAGE",
    materials: [
      { materialType: "PLANKS", tierOffset: 0, quantity: 16 },
      { materialType: "METALBAR", tierOffset: 0, quantity: 8 },
    ],
    tipId: "Favorit PvP murah meriah di Mists & BZ!",
    bestMarketsHint: "Brecilien, Bridgewatch, Caerleon, BM",
    liquidity: 5,
  },
  {
    baseKey: "ARMOR_PLATE_SET1",
    name: "Soldier Armor",
    category: "armor_other",
    station: "Warrior's Forge",
    slotType: "chest_bag",
    bonusCity: "Bridgewatch",
    bonusPercent: 15,
    journalType: "WARRIOR",
    materials: [{ materialType: "METALBAR", tierOffset: 0, quantity: 16 }],
    tipId: "Armor plate paling laku di PvP/PvE/BM.",
    bestMarketsHint: "Bridgewatch, Semua Royal, BM",
    liquidity: 5,
  },
  {
    baseKey: "SHOES_CLOTH_SET1",
    name: "Scholar Sandals",
    category: "armor_other",
    station: "Mage's Tower",
    slotType: "helmet_cape",
    bonusCity: "Bridgewatch",
    bonusPercent: 15,
    journalType: "MAGE",
    materials: [{ materialType: "CLOTH", tierOffset: 0, quantity: 8 }],
    tipId: "Sepatu regen mana paling laris di Albion.",
    bestMarketsHint: "Semua Kota & Black Market",
    liquidity: 5,
  },

  // ================= THETFORD (+15%) =================
  {
    baseKey: "MAIN_MACE",
    name: "Mace (1H)",
    category: "mace_fire_nature",
    station: "Warrior's Forge",
    slotType: "weapon_1h",
    bonusCity: "Thetford",
    bonusPercent: 15,
    journalType: "WARRIOR",
    materials: [
      { materialType: "METALBAR", tierOffset: 0, quantity: 16 },
      { materialType: "CLOTH", tierOffset: 0, quantity: 8 },
    ],
    tipId: "Tank PvE & small-scale wajib.",
    bestMarketsHint: "Thetford, Black Market",
    liquidity: 4,
  },
  {
    baseKey: "MAIN_NATURESTAFF",
    name: "Nature Staff (1H)",
    category: "mace_fire_nature",
    station: "Hunter's Lodge",
    slotType: "weapon_1h",
    bonusCity: "Thetford",
    bonusPercent: 15,
    journalType: "HUNTER",
    materials: [
      { materialType: "PLANKS", tierOffset: 0, quantity: 16 },
      { materialType: "CLOTH", tierOffset: 0, quantity: 8 },
    ],
    tipId: "Healer/solo PvE paling favorit! Laku sangat cepat.",
    bestMarketsHint: "Semua Royal, Brecilien, BM",
    liquidity: 5,
  },
  {
    baseKey: "MAIN_FIRESTAFF",
    name: "Fire Staff (1H)",
    category: "mace_fire_nature",
    station: "Mage's Tower",
    slotType: "weapon_1h",
    bonusCity: "Thetford",
    bonusPercent: 15,
    journalType: "MAGE",
    materials: [
      { materialType: "PLANKS", tierOffset: 0, quantity: 16 },
      { materialType: "METALBAR", tierOffset: 0, quantity: 8 },
    ],
    tipId: "DPS PvP 1v1/Mists sangat populer.",
    bestMarketsHint: "Thetford, Caerleon, Brecilien, BM",
    liquidity: 5,
  },
  {
    baseKey: "ARMOR_LEATHER_SET1",
    name: "Mercenary Jacket",
    category: "armor_other",
    station: "Hunter's Lodge",
    slotType: "chest_bag",
    bonusCity: "Thetford",
    bonusPercent: 15,
    journalType: "HUNTER",
    materials: [{ materialType: "LEATHER", tierOffset: 0, quantity: 16 }],
    tipId: "Jacket lifesteal paling laris untuk solo player di seluruh Albion!",
    bestMarketsHint: "Semua Kota & Black Market",
    liquidity: 5,
  },
  {
    baseKey: "ARMOR_LEATHER_SET3",
    name: "Assassin Jacket",
    category: "armor_other",
    station: "Hunter's Lodge",
    slotType: "chest_bag",
    bonusCity: "Thetford",
    bonusPercent: 15,
    journalType: "HUNTER",
    materials: [{ materialType: "LEATHER", tierOffset: 0, quantity: 16 }],
    tipId: "Jacket invisibility wajib Mists/ganking/gather.",
    bestMarketsHint: "Brecilien, Caerleon, Semua Royal",
    liquidity: 5,
  },
  {
    baseKey: "HEAD_CLOTH_SET2",
    name: "Cleric Cowl",
    category: "armor_other",
    station: "Mage's Tower",
    slotType: "helmet_cape",
    bonusCity: "Thetford",
    bonusPercent: 15,
    journalType: "MAGE",
    materials: [{ materialType: "CLOTH", tierOffset: 0, quantity: 8 }],
    tipId: "Cowl iceblock defensif sangat laris.",
    bestMarketsHint: "Thetford, Black Market, Brecilien",
    liquidity: 5,
  },

  // ================= CAERLEON (+15%) =================
  {
    baseKey: "2H_KNUCKLES_SET1",
    name: "Brawler Gloves",
    category: "war_gloves",
    station: "Warrior's Forge",
    slotType: "weapon_2h",
    bonusCity: "Caerleon",
    bonusPercent: 15,
    journalType: "WARRIOR",
    materials: [
      { materialType: "LEATHER", tierOffset: 0, quantity: 20 },
      { materialType: "METALBAR", tierOffset: 0, quantity: 12 },
    ],
    tipId: "War Gloves mendapat bonus crafting +15% di Caerleon.",
    bestMarketsHint: "Caerleon, Black Market",
    liquidity: 4,
  },

  // ================= BRECILIEN (+15%) =================
  {
    baseKey: "BAG",
    name: "Bag",
    category: "bag_cape",
    station: "Toolmaker",
    slotType: "chest_bag",
    bonusCity: "Brecilien",
    bonusPercent: 15,
    journalType: "TOOLMAKER",
    materials: [
      { materialType: "CLOTH", tierOffset: 0, quantity: 8 },
      { materialType: "LEATHER", tierOffset: 0, quantity: 8 },
    ],
    tipId: "Bonus +15% di Brecilien, tapi tetap super laris jika di-craft di Royal City untuk Black Market!",
    bestMarketsHint: "Black Market, Brecilien, Semua Kota",
    liquidity: 5,
  },
  {
    baseKey: "CAPE",
    name: "Cape",
    category: "bag_cape",
    station: "Toolmaker",
    slotType: "helmet_cape",
    bonusCity: "Brecilien",
    bonusPercent: 15,
    journalType: "TOOLMAKER",
    materials: [
      { materialType: "CLOTH", tierOffset: 0, quantity: 4 },
      { materialType: "LEATHER", tierOffset: 0, quantity: 4 },
    ],
    tipId: "Modal super ringan (8 bahan). Bonus +15% di Brecilien.",
    bestMarketsHint: "Black Market, Brecilien, Semua Kota",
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
    bonusCity: def.bonusCity,
    bonusPercent: def.bonusPercent,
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

export interface RefiningLineDef {
  refinedType: "PLANKS" | "LEATHER" | "CLOTH" | "METALBAR" | "STONEBLOCK";
  rawType: "WOOD" | "HIDE" | "FIBER" | "ORE" | "ROCK";
  bonusCity: CraftingCity;
  station: string;
  supportsEnchant: boolean;
}

export const REFINING_LINES: RefiningLineDef[] = [
  {
    refinedType: "PLANKS",
    rawType: "WOOD",
    bonusCity: "Fort Sterling",
    station: "Lumbermill",
    supportsEnchant: true,
  },
  {
    refinedType: "LEATHER",
    rawType: "HIDE",
    bonusCity: "Martlock",
    station: "Tanner",
    supportsEnchant: true,
  },
  {
    refinedType: "CLOTH",
    rawType: "FIBER",
    bonusCity: "Lymhurst",
    station: "Weaver",
    supportsEnchant: true,
  },
  {
    refinedType: "METALBAR",
    rawType: "ORE",
    bonusCity: "Thetford",
    station: "Smelter",
    supportsEnchant: true,
  },
  {
    refinedType: "STONEBLOCK",
    rawType: "ROCK",
    bonusCity: "Bridgewatch",
    station: "Stone Mason",
    supportsEnchant: false,
  },
];

export function resolveRefiningItem(
  line: RefiningLineDef,
  tier: Tier,
  enchantment: Enchantment
): ResolvedCraftItem {
  const effectiveEnchant: Enchantment =
    !line.supportsEnchant || tier <= 3 ? 0 : enchantment;
  const ratio = REFINING_RATIOS[tier];
  const id = getResourceItemId(line.refinedType, tier, effectiveEnchant);

  const materials = [
    {
      materialType: line.rawType as MaterialType,
      tier,
      enchantment: effectiveEnchant,
      quantity: ratio.rawQty,
      label: `${MATERIAL_NAMES[line.rawType][tier]}${effectiveEnchant > 0 ? `.${effectiveEnchant}` : ""}`,
      itemId: getResourceItemId(line.rawType, tier, effectiveEnchant),
    },
  ];

  if (ratio.prevRefinedQty > 0 && tier > 2) {
    const prevTier = (tier - 1) as Tier;
    const prevEnchant: Enchantment =
      !line.supportsEnchant || prevTier <= 3 ? 0 : effectiveEnchant;
    materials.push({
      materialType: line.refinedType,
      tier: prevTier,
      enchantment: prevEnchant,
      quantity: ratio.prevRefinedQty,
      label: `${MATERIAL_NAMES[line.refinedType][prevTier]}${prevEnchant > 0 ? `.${prevEnchant}` : ""}`,
      itemId: getResourceItemId(line.refinedType, prevTier, prevEnchant),
    });
  }

  const enchantSuffix = effectiveEnchant > 0 ? `.${effectiveEnchant}` : "";
  const refinedName = MATERIAL_NAMES[line.refinedType][tier];
  return {
    id,
    iconId: id,
    baseKey: line.refinedType,
    name: refinedName,
    displayName: `${refinedName} (T${tier}${enchantSuffix})`,
    tier,
    enchantment: effectiveEnchant,
    category: "refining",
    station: `${line.station} (${line.bonusCity})`,
    slotType: "refining",
    bonusCity: line.bonusCity,
    bonusPercent: 40,
    itemValue: getUnitMaterialItemValue(tier, effectiveEnchant),
    baseFame: 0,
    materials,
    tipId: `Bonus +40% refining ${refinedName} berada di ${line.bonusCity} (36.7% RRR tanpa Focus, ~53.9% dengan Focus).`,
    bestMarketsHint: "Semua Royal Cities (jual di kota craft yang butuh bahan ini)",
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

export function buildAllRefiningCatalog(): ResolvedCraftItem[] {
  const list: ResolvedCraftItem[] = [];
  const tiers: Tier[] = [3, 4, 5, 6, 7, 8];
  for (const line of REFINING_LINES) {
    for (const tier of tiers) {
      const enchants: Enchantment[] =
        !line.supportsEnchant || tier <= 3 ? [0] : [0, 1, 2, 3];
      for (const enchant of enchants) {
        list.push(resolveRefiningItem(line, tier, enchant));
      }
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
