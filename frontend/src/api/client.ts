import axios from "axios";
import type { Coin, PricePoint } from "../types";

const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:4001/api";

export const apiClient = axios.create({ baseURL: API_URL });

export async function fetchTopCoins(limit = 20): Promise<Coin[]> {
  const { data } = await apiClient.get<{ coins: Coin[] }>("/coins", { params: { limit } });
  return data.coins;
}

export async function fetchCoinHistory(coinId: string, days = 7): Promise<PricePoint[]> {
  const { data } = await apiClient.get<{ history: PricePoint[] }>(`/coins/${coinId}/history`, {
    params: { days },
  });
  return data.history;
}
