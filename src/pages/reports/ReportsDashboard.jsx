import { useState } from "react";
import { Link } from "react-router-dom";
import LineChartWrapper from "../../components/charts/LineChartWrapper.jsx";
import PieChartWrapper from "../../components/charts/PieChartWrapper.jsx";
import DashboardCard from "../../components/common/DashboardCard.jsx";

const TREND = [
  { month: "Mar", revenue: 82000 }, { month: "Apr", revenue: 88500 }, { month: "May", revenue: 91200 },
  { month: "Jun", revenue: 97800 }, { month: "Jul", revenue: 104300 }, { month: "Aug", revenue: 111600 },
];

const DEPT_SHARE = [
  { name: "OPD", value: 38 }, { name: "IPD", value: 27 }, { name: "Pharmacy", value: 18 }, { name: "Lab", value: 17 },
];

const DEPARTMENTS = ["Cardiology", "Orthopedics", "Pediatrics", "Radiology"];

export default function ReportsDashboard() {
  const [range, setRange] = useState("Last 6 months");

  return (
    <>
      <div className="page-header">
        <div>
          <h1>Reports</h1>
          <p>Hospital-wide performance overview</p>
        </div>
        <select value={range} onChange={(e) => setRange(e.target.value)} style={{ border: "1px solid var(--color-border)", borderRadius: 6, padding: "8px 12px" }}>
          <option>Last 30 days</option>
          <option>Last 6 months</option>
          <option>Year to date</option>
        </select>
      </div>

      <div className="kpi-grid">
        <DashboardCard label="Total revenue" value="$575,400" icon="💰" trend="6.9% vs prior period" trendDirection="up" />
        <DashboardCard label="Patients served" value="6,842" icon="🧑‍🤝‍🧑" trend="3.2%" trendDirection="up" />
        <DashboardCard label="Avg. length of stay" value="3.4 days" icon="🛏️" trend="0.2 days" trendDirection="down" />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 16, marginBottom: 16 }}>
        <div className="card">
          <div className="card-body">
            <h3>Revenue trend</h3>
            <LineChartWrapper data={TREND} xKey="month" lines={[{ key: "revenue", label: "Revenue", color: "#4f6df5" }]} />
          </div>
        </div>
        <div className="card">
          <div className="card-body">
            <h3>Revenue by department</h3>
            <PieChartWrapper data={DEPT_SHARE} />
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-body">
          <h3>Department drill-downs</h3>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 10 }}>
            {DEPARTMENTS.map((d) => (
              <Link key={d} to={`/reports/department/${d.toLowerCase()}`} className="btn btn-sm">{d} →</Link>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
