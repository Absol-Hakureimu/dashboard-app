import type { Coin } from "../types";
import Sparkline from "./Sparkline";

interface Props {
  coin: Coin;
  onSelect: (coin: Coin) => void;
}

function formatCompact(value: number): string {
  return new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 2 }).format(value);
}

function formatPrice(price: number): string {
  return price >= 1
    ? price.toLocaleString("en-US", { style: "currency", currency: "USD" })
    : `$${price.toFixed(6)}`;
}

export default function CoinCard({ coin, onSelect }: Props) {
  const isPositive = coin.price_change_percentage_24h >= 0;

  return (
    <button
      onClick={() => onSelect(coin)}
      className="text-left bg-surface border border-border rounded-lg p-4 hover:border-highlight/50 hover:bg-surfaceHover transition focus:outline-none focus-visible:ring-2 focus-visible:ring-highlight"
    >
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <img src={coin.image} alt={coin.name} className="w-6 h-6 rounded-full" />
          <div>
            <p className="text-sm font-medium text-ink leading-tight">{coin.name}</p>
            <p className="text-xs text-muted uppercase font-mono">{coin.symbol}</p>
          </div>
        </div>
        <span className="text-xs font-mono text-muted">#{coin.market_cap_rank}</span>
      </div>

      <p className="font-mono text-lg font-semibold text-ink mb-1">{formatPrice(coin.current_price)}</p>

      <div className="flex items-center justify-between mb-2">
        <span className={`font-mono text-xs ${isPositive ? "text-gain" : "text-loss"}`}>
          {isPositive ? "▲" : "▼"} {Math.abs(coin.price_change_percentage_24h).toFixed(2)}% (24h)
        </span>
        <span className="text-xs text-muted font-mono">Cap. {formatCompact(coin.market_cap)}</span>
      </div>

      {coin.sparkline_in_7d && (
        <Sparkline data={coin.sparkline_in_7d.price} positive={isPositive} />
      )}
    </button>
  );
}
