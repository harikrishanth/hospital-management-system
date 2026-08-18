import { useParams } from "react-router-dom";
import BarChartWrapper from "../../components/charts/BarChartWrapper.jsx";
import DashboardCard from "../../components/common/DashboardCard.jsx";
import { capitalize } from "../../utils/formatters.js";

const VISITS_BY_WEEK = [
  { week: "W1", visits: 82 }, { week: "W2", visits: 95 }, { week: "W3", visits: 88 }, { week: "W4", visits: 104 },
];

export default function DepartmentReport() {
  const { dept } = useParams();

  return (
    <>
      <div className="page-header">
        <div>
          <h1>{capitalize(dept)} — department report</h1>
          <p>Monthly performance snapshot</p>
        </div>
      </div>

      <div className="kpi-grid">
        <DashboardCard label="Total visits" value="369" icon="🧑‍🤝‍🧑" />
        <DashboardCard label="Avg. wait time" value="14 min" icon="⏱️" />
        <DashboardCard label="Patient satisfaction" value="4.6 / 5" icon="⭐" />
      </div>

      <div className="card">
        <div className="card-body">
          <h3>Weekly visits</h3>
          <BarChartWrapper data={VISITS_BY_WEEK} xKey="week" bars={[{ key: "visits", label: "Visits", color: "#4f6df5" }]} />
        </div>
      </div>
    </>
  );
}
