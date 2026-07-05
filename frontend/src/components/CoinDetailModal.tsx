import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { useCoinHistory } from "../hooks/useCoins";
import type { Coin } from "../types";

interface Props {
  coin: Coin;
  onClose: () => void;
}

function formatPrice(price: number): string {
  return price >= 1
    ? price.toLocaleString("en-US", { style: "currency", currency: "USD" })
    : `$${price.toFixed(6)}`;
}

export default function CoinDetailModal({ coin, onClose }: Props) {
  const { data: history, isLoading } = useCoinHistory(coin.id, 7);
  const isPositive = coin.price_change_percentage_24h >= 0;

  const chartData = history?.map((p) => ({
    time: new Date(p.timestamp).toLocaleDateString("es-GT", { day: "2-digit", month: "short" }),
    price: p.price,
  }));

  return (
    <div
      className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-surface border border-border rounded-xl p-6 w-full max-w-2xl"
      >
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <img src={coin.image} alt={coin.name} className="w-8 h-8 rounded-full" />
            <div>
              <h2 className="font-semibold text-ink">{coin.name}</h2>
              <p className="text-xs text-muted uppercase font-mono">{coin.symbol}</p>
            </div>
          </div>
          <button onClick={onClose} className="text-muted hover:text-ink transition text-xl leading-none">
            ✕
          </button>
        </div>

        <div className="flex items-baseline gap-3 mb-6">
          <span className="font-mono text-3xl font-bold text-ink">{formatPrice(coin.current_price)}</span>
          <span className={`font-mono text-sm ${isPositive ? "text-gain" : "text-loss"}`}>
            {isPositive ? "▲" : "▼"} {Math.abs(coin.price_change_percentage_24h).toFixed(2)}% (24h)
          </span>
        </div>

        <div className="h-64">
          {isLoading ? (
            <p className="text-muted text-sm">Cargando historial de 7 días...</p>
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <CartesianGrid stroke="#232B3D" strokeDasharray="3 3" />
                <XAxis dataKey="time" stroke="#7B8AA6" fontSize={11} tickLine={false} />
                <YAxis
                  stroke="#7B8AA6"
                  fontSize={11}
                  tickLine={false}
                  domain={["auto", "auto"]}
                  tickFormatter={(v) => `$${Number(v).toLocaleString()}`}
                />
                <Tooltip
                  contentStyle={{ background: "#141B2D", border: "1px solid #232B3D", fontFamily: "IBM Plex Mono" }}
                  labelStyle={{ color: "#7B8AA6" }}
                  formatter={(value: number) => [formatPrice(value), "Precio"]}
                />
                <Line type="monotone" dataKey="price" stroke={isPositive ? "#3ECF8E" : "#F2545B"} strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>
    </div>
  );
}
