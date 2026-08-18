import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

export default function BarChartWrapper({ data, xKey, bars, height = 260 }) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart data={data} margin={{ top: 8, right: 16, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
        <XAxis dataKey={xKey} tick={{ fontSize: 12 }} stroke="var(--color-text-muted)" />
        <YAxis tick={{ fontSize: 12 }} stroke="var(--color-text-muted)" />
        <Tooltip />
        {bars.map((bar) => (
          <Bar key={bar.key} dataKey={bar.key} name={bar.label || bar.key} fill={bar.color || "#4f6df5"} radius={[4, 4, 0, 0]} />
        ))}
      </BarChart>
    </ResponsiveContainer>
  );
}
