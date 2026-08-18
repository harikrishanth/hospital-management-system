import DashboardCard from "../../components/common/DashboardCard.jsx";
import LineChartWrapper from "../../components/charts/LineChartWrapper.jsx";
import BarChartWrapper from "../../components/charts/BarChartWrapper.jsx";
import { useAuth } from "../../hooks/useAuth.js";

const REVENUE_TREND = [
  { month: "Mar", revenue: 82000, expenses: 61000 },
  { month: "Apr", revenue: 88500, expenses: 63500 },
  { month: "May", revenue: 91200, expenses: 65800 },
  { month: "Jun", revenue: 97800, expenses: 68200 },
  { month: "Jul", revenue: 104300, expenses: 71000 },
  { month: "Aug", revenue: 111600, expenses: 73900 },
];

const FOOTFALL_BY_DEPT = [
  { dept: "OPD", visits: 420 },
  { dept: "Emergency", visits: 165 },
  { dept: "IPD", visits: 96 },
  { dept: "Lab", visits: 240 },
  { dept: "Pharmacy", visits: 310 },
];

export default function AdminDashboard() {
  const { user } = useAuth();

  return (
    <>
      <div className="page-header">
        <div>
          <h1>Welcome back, {user?.name || "Admin"}</h1>
          <p>Here's how {user?.branch || "the hospital"} is performing today.</p>
        </div>
      </div>

      <div className="kpi-grid">
        <DashboardCard label="Bed occupancy" value="82%" icon="🛏️" trend="4% vs last week" trendDirection="up" />
        <DashboardCard label="Monthly revenue" value="$111,600" icon="💰" trend="7.1% vs last month" trendDirection="up" />
        <DashboardCard label="Today's footfall" value="1,231" icon="🚶" trend="2.3% vs yesterday" trendDirection="down" />
        <DashboardCard label="Avg. wait time" value="18 min" icon="⏱️" trend="3 min faster" trendDirection="up" />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 16 }}>
        <div className="card">
          <div className="card-body">
            <h3>Revenue vs expenses</h3>
            <LineChartWrapper
              data={REVENUE_TREND}
              xKey="month"
              lines={[
                { key: "revenue", label: "Revenue", color: "#4f6df5" },
                { key: "expenses", label: "Expenses", color: "#e5484d" },
              ]}
            />
          </div>
        </div>
        <div className="card">
          <div className="card-body">
            <h3>Footfall by department</h3>
            <BarChartWrapper data={FOOTFALL_BY_DEPT} xKey="dept" bars={[{ key: "visits", label: "Visits", color: "#17a673" }]} />
          </div>
        </div>
      </div>
    </>
  );
}
