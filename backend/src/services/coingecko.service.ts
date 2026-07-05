import axios from "axios";
import { cache } from "../cache/memoryCache";

const COINGECKO_BASE = "https://api.coingecko.com/api/v3";

// TTLs pensados para no exceder el rate limit gratuito de CoinGecko (~10-30 llamadas/min)
const MARKETS_TTL_MS = 60_000; // 1 minuto
const HISTORY_TTL_MS = 5 * 60_000; // 5 minutos

export interface CoinMarketData {
  id: string;
  symbol: string;
  name: string;
  image: string;
  current_price: number;
  market_cap: number;
  market_cap_rank: number;
  price_change_percentage_24h: number;
  total_volume: number;
  sparkline_in_7d?: { price: number[] };
}

export async function getTopCoins(limit = 20): Promise<CoinMarketData[]> {
  const cacheKey = `markets:${limit}`;
  const cached = cache.get<CoinMarketData[]>(cacheKey);
  if (cached) return cached;

  const { data } = await axios.get<CoinMarketData[]>(`${COINGECKO_BASE}/coins/markets`, {
    params: {
      vs_currency: "usd",
      order: "market_cap_desc",
      per_page: limit,
      page: 1,
      sparkline: true,
      price_change_percentage: "24h",
    },
  });

  cache.set(cacheKey, data, MARKETS_TTL_MS);
  return data;
}

export interface PricePoint {
  timestamp: number;
  price: number;
}

export async function getCoinHistory(coinId: string, days = 7): Promise<PricePoint[]> {
  const cacheKey = `history:${coinId}:${days}`;
  const cached = cache.get<PricePoint[]>(cacheKey);
  if (cached) return cached;

  const { data } = await axios.get<{ prices: [number, number][] }>(
    `${COINGECKO_BASE}/coins/${coinId}/market_chart`,
    { params: { vs_currency: "usd", days } }
  );

  const points = data.prices.map(([timestamp, price]) => ({ timestamp, price }));
  cache.set(cacheKey, points, HISTORY_TTL_MS);
  return points;
}
