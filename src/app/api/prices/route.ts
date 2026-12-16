import type { NextRequest } from "next/server";
import { ALBION_SERVERS, ALL_MARKET_LOCATIONS } from "@/lib/albion/constants";
import type { AlbionServerId, AodpPriceEntry, PriceMap } from "@/lib/albion/types";

const CHUNK_SIZE = 45;

function chunkArray<T>(arr: T[], size: number): T[][] {
  const chunks: T[][] = [];
  for (let i = 0; i < arr.length; i += size) {
    chunks.push(arr.slice(i, i + size));
  }
  return chunks;
}

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const serverParam = (searchParams.get("server") || "east") as AlbionServerId;
  const server = ALBION_SERVERS[serverParam] ? serverParam : "east";
  const itemsParam = searchParams.get("items") || "";
  const locationsParam =
    searchParams.get("locations") || ALL_MARKET_LOCATIONS.join(",");

  const itemIds = itemsParam
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  if (itemIds.length === 0) {
    return Response.json(
      { error: "Parameter 'items' wajib diisi." },
      { status: 400 }
    );
  }

  // Deduplicate and cap to prevent abuse
  const uniqueIds = Array.from(new Set(itemIds)).slice(0, 500);
  const chunks = chunkArray(uniqueIds, CHUNK_SIZE);
  const baseUrl = ALBION_SERVERS[server].apiBase;
  const encodedLocations = encodeURIComponent(locationsParam);

  const priceMap: PriceMap = {};
  const chunkErrors: string[] = [];

  await Promise.all(
    chunks.map(async (chunk) => {
      const joined = chunk.map((id) => encodeURIComponent(id)).join(",");
      const url = `${baseUrl}/api/v2/stats/prices/${joined}.json?locations=${encodedLocations}&qualities=1`;

      try {
        const res = await fetch(url, {
          headers: {
            Accept: "application/json",
            "User-Agent": "AlbionFSCraftingHelper/1.0",
          },
          signal: AbortSignal.timeout(12000),
          cache: "no-store",
        });

        if (!res.ok) {
          chunkErrors.push(`HTTP ${res.status} dari AODP`);
          return;
        }

        const data = (await res.json()) as AodpPriceEntry[];
        for (const entry of data) {
          if (!priceMap[entry.item_id]) {
            priceMap[entry.item_id] = {};
          }
          const existing = priceMap[entry.item_id][entry.city];
          // Prefer quality 1 or valid prices
          if (
            !existing ||
            entry.quality === 1 ||
            (existing.sell_price_min === 0 && entry.sell_price_min > 0)
          ) {
            priceMap[entry.item_id][entry.city] = entry;
          }
        }
      } catch (err) {
        chunkErrors.push(
          err instanceof Error ? err.message : "Gagal menghubungi API AODP"
        );
      }
    })
  );

  return Response.json(
    {
      server,
      fetchedAt: new Date().toISOString(),
      requestedCount: uniqueIds.length,
      foundCount: Object.keys(priceMap).length,
      partialErrors: chunkErrors,
      prices: priceMap,
    },
    {
      headers: {
        "Cache-Control": "s-maxage=90, stale-while-revalidate=180",
      },
    }
  );
}
