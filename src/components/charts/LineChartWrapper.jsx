import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

export default function LineChartWrapper({ data, xKey, lines, height = 260 }) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <LineChart data={data} margin={{ top: 8, right: 16, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
        <XAxis dataKey={xKey} tick={{ fontSize: 12 }} stroke="var(--color-text-muted)" />
        <YAxis tick={{ fontSize: 12 }} stroke="var(--color-text-muted)" />
        <Tooltip />
        {lines.map((line) => (
          <Line key={line.key} type="monotone" dataKey={line.key} name={line.label || line.key} stroke={line.color || "#4f6df5"} strokeWidth={2} dot={false} />
        ))}
      </LineChart>
    </ResponsiveContainer>
  );
}
