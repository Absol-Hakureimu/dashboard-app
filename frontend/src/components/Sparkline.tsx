import { LineChart, Line, ResponsiveContainer } from "recharts";

interface Props {
  data: number[];
  positive: boolean;
}

export default function Sparkline({ data, positive }: Props) {
  const chartData = data.map((price, i) => ({ i, price }));
  const color = positive ? "#3ECF8E" : "#F2545B";

  return (
    <ResponsiveContainer width="100%" height={48}>
      <LineChart data={chartData}>
        <Line type="monotone" dataKey="price" stroke={color} strokeWidth={1.5} dot={false} isAnimationActive={false} />
      </LineChart>
    </ResponsiveContainer>
  );
}
