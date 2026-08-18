import { Link } from "react-router-dom";
import DashboardCard from "../../components/common/DashboardCard.jsx";
import { useAuth } from "../../hooks/useAuth.js";

const VITALS_DUE = [
  { bed: "12A", patient: "Elena Ruiz", due: "10:00 AM" },
  { bed: "14C", patient: "David Lee", due: "10:15 AM" },
  { bed: "09B", patient: "Grace Kim", due: "10:30 AM" },
];

const BED_SUMMARY = [
  { label: "Occupied", count: 34, tone: "danger" },
  { label: "Available", count: 12, tone: "success" },
  { label: "Cleaning", count: 4, tone: "warning" },
];

export default function NurseDashboard() {
  const { user } = useAuth();

  return (
    <>
      <div className="page-header">
        <div>
          <h1>Ward overview, {user?.name || "Nurse"}</h1>
          <p>Vitals due and current bed status.</p>
        </div>
        <Link to="/ipd/beds" className="btn btn-primary">Open bed board</Link>
      </div>

      <div className="kpi-grid">
        {BED_SUMMARY.map((b) => (
          <DashboardCard key={b.label} label={`Beds — ${b.label}`} value={b.count} icon="🛏️" />
        ))}
        <DashboardCard label="Vitals due (next hour)" value={VITALS_DUE.length} icon="📋" />
      </div>

      <div className="card">
        <div className="card-body">
          <h3>Vitals due</h3>
        </div>
        <div className="table-wrap">
          <table className="data-table">
            <thead><tr><th>Bed</th><th>Patient</th><th>Due</th><th></th></tr></thead>
            <tbody>
              {VITALS_DUE.map((v) => (
                <tr key={v.bed}>
                  <td>{v.bed}</td>
                  <td>{v.patient}</td>
                  <td>{v.due}</td>
                  <td><button type="button" className="btn btn-sm">Record vitals</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
