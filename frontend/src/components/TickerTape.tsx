import type { Coin } from "../types";

interface Props {
  coins: Coin[];
}

function formatPrice(price: number): string {
  return price >= 1
    ? price.toLocaleString("en-US", { style: "currency", currency: "USD" })
    : `$${price.toFixed(6)}`;
}

export default function TickerTape({ coins }: Props) {
  // Duplicamos la lista para lograr un loop infinito perfecto con la animación CSS
  const items = [...coins, ...coins];

  return (
    <div className="w-full overflow-hidden bg-surface border-b border-border py-2">
      <div className="flex w-max animate-ticker">
        {items.map((coin, i) => {
          const isPositive = coin.price_change_percentage_24h >= 0;
          return (
            <div
              key={`${coin.id}-${i}`}
              className="flex items-center gap-2 px-6 whitespace-nowrap font-mono text-sm"
            >
              <span className="text-muted uppercase">{coin.symbol}</span>
              <span className="text-ink">{formatPrice(coin.current_price)}</span>
              <span className={isPositive ? "text-gain" : "text-loss"}>
                {isPositive ? "▲" : "▼"} {Math.abs(coin.price_change_percentage_24h).toFixed(2)}%
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
