// KPI stat card used across every role dashboard.
export default function DashboardCard({ label, value, icon = "📈", trend, trendDirection = "up" }) {
  return (
    <div className="card kpi-card">
      <div className="kpi-top">
        <span className="kpi-icon">{icon}</span>
      </div>
      <div className="kpi-value">{value}</div>
      <div className="kpi-label">{label}</div>
      {trend && <div className={`kpi-trend ${trendDirection}`}>{trendDirection === "up" ? "▲" : "▼"} {trend}</div>}
    </div>
  );
}
