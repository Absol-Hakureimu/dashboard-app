import { useState } from "react";
import { useTopCoins } from "../hooks/useCoins";
import TickerTape from "../components/TickerTape";
import CoinCard from "../components/CoinCard";
import CoinDetailModal from "../components/CoinDetailModal";
import type { Coin } from "../types";

export default function DashboardPage() {
  const { data: coins, isLoading, isError } = useTopCoins(20);
  const [selectedCoin, setSelectedCoin] = useState<Coin | null>(null);

  return (
    <div className="min-h-screen flex flex-col">
      {coins && coins.length > 0 && <TickerTape coins={coins} />}

      <header className="px-6 py-6 border-b border-border">
        <h1 className="font-mono text-xl font-semibold text-ink">Market Pulse</h1>
        <p className="text-sm text-muted mt-1">
          Analítica de mercado en vivo · datos de CoinGecko · se actualiza cada minuto
        </p>
      </header>

      <main className="flex-1 px-6 py-6">
        {isLoading && <p className="text-muted text-sm">Cargando datos de mercado...</p>}

        {isError && (
          <p className="text-loss text-sm">
            No se pudieron cargar los datos. Verifica que el backend esté corriendo en el puerto 4001.
          </p>
        )}

        {coins && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {coins.map((coin) => (
              <CoinCard key={coin.id} coin={coin} onSelect={setSelectedCoin} />
            ))}
          </div>
        )}
      </main>

      {selectedCoin && (
        <CoinDetailModal coin={selectedCoin} onClose={() => setSelectedCoin(null)} />
      )}
    </div>
  );
}
