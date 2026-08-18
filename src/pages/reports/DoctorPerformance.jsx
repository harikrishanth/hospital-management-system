import { useParams } from "react-router-dom";
import LineChartWrapper from "../../components/charts/LineChartWrapper.jsx";
import DashboardCard from "../../components/common/DashboardCard.jsx";

const CONSULTS_TREND = [
  { month: "Mar", consultations: 142 }, { month: "Apr", consultations: 158 }, { month: "May", consultations: 151 },
  { month: "Jun", consultations: 167 }, { month: "Jul", consultations: 174 }, { month: "Aug", consultations: 169 },
];

export default function DoctorPerformance() {
  const { id } = useParams();

  return (
    <>
      <div className="page-header">
        <div>
          <h1>Doctor performance — {id}</h1>
          <p>Dr. Priya Nair · Cardiology</p>
        </div>
      </div>

      <div className="kpi-grid">
        <DashboardCard label="Consultations (Aug)" value="169" icon="🩺" trend="2.9% vs Jul" trendDirection="down" />
        <DashboardCard label="Avg. consult time" value="16 min" icon="⏱️" />
        <DashboardCard label="Patient rating" value="4.8 / 5" icon="⭐" />
        <DashboardCard label="No-show rate" value="3.1%" icon="🚫" />
      </div>

      <div className="card">
        <div className="card-body">
          <h3>Consultations over time</h3>
          <LineChartWrapper data={CONSULTS_TREND} xKey="month" lines={[{ key: "consultations", label: "Consultations", color: "#4f6df5" }]} />
        </div>
      </div>
    </>
  );
}
