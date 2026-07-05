import { useQuery } from "@tanstack/react-query";
import { fetchTopCoins, fetchCoinHistory } from "../api/client";

export function useTopCoins(limit = 20) {
  return useQuery({
    queryKey: ["coins", limit],
    queryFn: () => fetchTopCoins(limit),
    refetchInterval: 60_000, // refresca cada minuto, igual que el TTL del backend
  });
}

export function useCoinHistory(coinId: string | null, days = 7) {
  return useQuery({
    queryKey: ["coin-history", coinId, days],
    queryFn: () => fetchCoinHistory(coinId as string, days),
    enabled: !!coinId,
  });
}
